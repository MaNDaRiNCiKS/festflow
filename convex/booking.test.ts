/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { api, internal } from "./_generated/api";
import schema from "./schema";
import { findConflicts } from "./shared/venue";

const modules = import.meta.glob("./**/!(*.test).*s");

async function setup() {
  const t = convexTest(schema, modules);
  await t.mutation(internal.festivals.seed, {});
  const festival = (await t.query(api.festivals.bySlug, { slug: "atlas-festival-2027" }))!;
  const alice = t.withIdentity({ subject: "alice", name: "Alice" });
  const bob = t.withIdentity({ subject: "bob", name: "Bob" });
  const admin = t.withIdentity({ subject: "boss", role: "admin" });
  return { t, festival, alice, bob, admin };
}
const holder = { name: "Alice", email: "alice@example.com", phone: "" };

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("seat holds", () => {
  test("two buyers cannot hold the same seat", async () => {
    const { festival, alice, bob } = await setup();
    await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:A1" });
    await expect(bob.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:A1" })).rejects.toThrow("зайняте");

    const seen = await bob.query(api.seats.taken, { festivalId: festival._id });
    expect(seen).toEqual([expect.objectContaining({ seatId: "t-vip:A1", status: "held", mine: false })]);
  });

  test("rejects seats that do not exist and anonymous users", async () => {
    const { t, festival, alice } = await setup();
    await expect(alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:Z99" })).rejects.toThrow("немає");
    await expect(alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-day:A1" })).rejects.toThrow("немає");
    await expect(t.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:A1" })).rejects.toThrow("Увійдіть");
  });

  test("hold expires after 10 minutes and the seat is free again", async () => {
    const { t, festival, alice, bob } = await setup();
    await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:A2" });
    vi.advanceTimersByTime(10 * 60_000 + 1000);
    await t.finishInProgressScheduledFunctions();
    expect(await t.query(api.seats.taken, { festivalId: festival._id })).toEqual([]);
    await bob.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:A2" });
  });

  test("max 8 seats per buyer", async () => {
    const { festival, alice } = await setup();
    for (let i = 1; i <= 8; i++) await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: `t-vip:B${i}` });
    await expect(alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:B9" })).rejects.toThrow("8");
  });
});

describe("checkout", () => {
  test("sells held seats + general tickets at server prices", async () => {
    const { t, festival, alice, bob } = await setup();
    await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:C3" });
    await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:C4" });
    const dayBefore = festival.ticketTypes.find((x) => x.id === "t-day")!.available;

    await alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [{ ticketTypeId: "t-day", quantity: 2 }], holder });

    const [order] = await alice.query(api.orders.mine, {});
    expect(order.total).toBe(2 * 1500 + 2 * 7500);
    expect(order.tickets).toHaveLength(4);
    expect(order.tickets.filter((x) => x.seatId).map((x) => x.seatId).sort()).toEqual(["t-vip:C3", "t-vip:C4"]);

    const after = (await t.query(api.festivals.bySlug, { slug: "atlas-festival-2027" }))!;
    expect(after.ticketTypes.find((x) => x.id === "t-day")!.available).toBe(dayBefore - 2);

    // Sold seats never expire.
    vi.advanceTimersByTime(60 * 60_000);
    await t.finishInProgressScheduledFunctions();
    await expect(bob.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-vip:C3" })).rejects.toThrow();
  });

  test("empty cart and oversold general tickets are rejected", async () => {
    const { festival, alice } = await setup();
    await expect(alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [], holder })).rejects.toThrow("Оберіть");
    await expect(
      alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [{ ticketTypeId: "t-vip", quantity: 1 }], holder })
    ).rejects.toThrow("Невідомий");
    await expect(
      alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [{ ticketTypeId: "t-day", quantity: 11 }], holder })
    ).rejects.toThrow("від 1 до 10");
  });

  test("cancel returns seats and tickets to sale", async () => {
    const { festival, alice, bob } = await setup();
    await alice.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-lounge:A1" });
    const orderId = await alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [], holder });
    await expect(bob.mutation(api.orders.cancel, { orderId })).rejects.toThrow("не знайдено");
    await alice.mutation(api.orders.cancel, { orderId });
    await bob.mutation(api.seats.hold, { festivalId: festival._id, seatId: "t-lounge:A1" });
  });
});

describe("check-in", () => {
  test("only admins scan, a ticket works once", async () => {
    const { festival, alice, admin } = await setup();
    await alice.mutation(api.orders.checkout, { festivalId: festival._id, general: [{ ticketTypeId: "t-full", quantity: 1 }], holder });
    const [{ tickets }] = await alice.query(api.orders.mine, {});
    const code = tickets[0].code;

    await expect(alice.mutation(api.orders.checkIn, { code })).rejects.toThrow("організатора");
    expect(await admin.mutation(api.orders.checkIn, { code })).toMatchObject({ ok: true, holderName: "Alice" });
    expect(await admin.mutation(api.orders.checkIn, { code })).toMatchObject({ ok: false });
    expect(await admin.mutation(api.orders.checkIn, { code: "nope" })).toMatchObject({ ok: false, reason: "Квиток не знайдено" });

    const stats = await admin.query(api.orders.stats, {});
    expect(stats).toMatchObject({ orders: 1, tickets: 1, revenue: 3900 });
  });
});

describe("favorites & schedule", () => {
  test("toggle is per user", async () => {
    const { festival, alice, bob } = await setup();
    expect(await alice.mutation(api.favorites.toggle, { festivalId: festival._id })).toBe(true);
    expect(await alice.query(api.favorites.ids, {})).toEqual([festival._id]);
    expect(await bob.query(api.favorites.ids, {})).toEqual([]);

    await alice.mutation(api.schedule.toggle, { festivalId: festival._id, artistId: "a1" });
    expect(await alice.query(api.schedule.picks, { festivalId: festival._id })).toEqual(["a1"]);
  });

  test("findConflicts catches overlaps, incl. after midnight", () => {
    const s = (id: string, day: number, start: string, end: string) => ({ id, name: id, day, start, end });
    const c = findConflicts([s("a", 1, "23:00", "00:30"), s("b", 1, "00:00", "01:00"), s("c", 2, "23:00", "00:30"), s("d", 1, "21:00", "22:30")]);
    expect(c.map(([a, b]) => a.id + b.id)).toEqual(["ab"]);
  });
});

describe("admin festivals", () => {
  test("create validates and requires admin", async () => {
    const { alice, admin } = await setup();
    const input = {
      slug: "new-fest", name: "New Fest", tagline: "x", description: "x", city: "Київ", venue: "x", country: "Україна",
      date: "2027-10-01", endDate: "2027-10-02", genres: ["rock" as const], prices: [100, 200, 300, 400],
      headliners: ["A"], main: [], organizer: "x", photo: 0,
    };
    await expect(alice.mutation(api.festivals.create, input)).rejects.toThrow("організатора");
    await expect(admin.mutation(api.festivals.create, { ...input, slug: "Bad Slug" })).rejects.toThrow("Slug");
    await admin.mutation(api.festivals.create, input);
    await expect(admin.mutation(api.festivals.create, input)).rejects.toThrow("вже існує");
  });
});
