// Seed data: real festivals of Ukraine and Europe.
// Names, cities and venues are real; 2027 dates and line-ups are approximate (demo),
// prices are converted to UAH and the purchase flow is mocked.
// Photos are royalty-free Unsplash images, not official festival photos.

type Genre = "rock" | "electronic" | "pop" | "jazz" | "indie" | "folk" | "hip-hop" | "classical" | "techno" | "metal";

const img = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80`;
const PHOTOS = [
  "1459749411175-04bf5292ceea", "1470229722913-7c0e2dbbafd3", "1492684223066-81342ee5ff30",
  "1429962714451-bb934ecdc4ec", "1506157786151-b8491531f063",
  "1415201364774-f6f0bb35f28f", "1465847899084-d164df4dedc6", "1485579149621-3123dd979885",
  "1493225457124-a3eb161ffa5f", "1493676304819-0d7a8d026dcf", "1501281668745-f7f57925c3b4",
  "1511735111819-9a3f7709049c", "1514525253161-7a46d19cd819", "1516280440614-37939bbacd81",
  "1533174072545-7a4b6ad7a6c3", "1540039155733-5bb30b53aa14",

];

const STAGES = ["Main Stage", "Second Stage", "Club Stage"];
// Evening slots per stage, headliners last.
const SLOTS: [string, string][] = [["23:00", "00:30"], ["21:00", "22:30"], ["19:00", "20:15"], ["17:30", "18:30"]];

function lineup(headliners: string[], main: string[], support: string[], days: number) {
  const all = [
    ...headliners.map((name) => ({ name, role: "headliner" as const })),
    ...main.map((name) => ({ name, role: "main" as const })),
    ...support.map((name) => ({ name, role: "support" as const })),
  ];
  // Spread artists over days and stages; some deliberately overlap so the schedule shows conflicts.
  return all.map((a, i) => {
    const day = (i % days) + 1;
    const stageIdx = a.role === "headliner" ? 0 : a.role === "main" ? i % 2 : 2;
    const [start, end] = SLOTS[a.role === "headliner" ? 0 : (Math.floor(i / days) % 3) + 1];
    return { id: `a${i + 1}`, ...a, day, stage: STAGES[stageIdx], start, end };
  });
}

function tickets(day: number, full: number, vip: number, lounge: number, sold = 0.35) {
  const left = (total: number) => Math.round(total * (1 - sold));
  return [
    { id: "t-day", zone: "general" as const, name: "Day Pass", description: "Вхід на один день, зона General", price: day, total: 6000, available: left(6000), perks: ["Доступ до всіх сцен", "Фудкорт і зони відпочинку"] },
    { id: "t-full", zone: "fan" as const, name: "Fan Zone Pass", description: "Усі дні фестивалю, фан-зона біля головної сцени", price: full, total: 2500, available: left(2500), perks: ["Усі дні", "Фан-зона біля сцени", "Окремий вхід"] },
    { id: "t-vip", zone: "vip" as const, name: "VIP Tribune", description: "Іменне місце на VIP-трибуні з видом на головну сцену", price: vip, total: 60, available: 60, seating: { rows: 5, perRow: 12 }, perks: ["Своє місце на трибуні", "VIP-бар", "Преміум-туалети", "Вхід без черг"] },
    { id: "t-lounge", zone: "lounge" as const, name: "Lounge Table", description: "Місце за столиком у лаунж-зоні з обслуговуванням", price: lounge, total: 24, available: 24, seating: { rows: 3, perRow: 8 }, perks: ["Місце за столиком", "Welcome drink", "Офіціант", "Зустріч з артистами"] },
  ];
}

const COMMON_FAQ = [
  { question: "Чи можна повернути квиток?", answer: "Так, у профілі до початку фестивалю. Місця на VIP-трибуні та в лаунжі одразу повертаються в продаж." },
  { question: "Як пройти на фестиваль?", answer: "Покажіть QR-код квитка з профілю на вході. Роздруковувати не потрібно." },
  { question: "Чи справжня тут оплата?", answer: "Ні, FestFlow — навчальний проєкт, оплата імітується, гроші не списуються." },
];

export interface FestivalInput {
  slug: string; name: string; tagline: string; description: string; city: string; venue: string; country: string;
  date: string; endDate: string; genres: Genre[]; prices: [number, number, number, number];
  headliners: string[]; main: string[]; support: string[]; organizer: string;
  rating: number; attendees: number; capacity: number; trending?: boolean; featured?: boolean; ageRestriction?: string;
  photo: number;
}

export function fest(f: FestivalInput) {
  const days = Math.max(1, Math.round((Date.parse(f.endDate) - Date.parse(f.date)) / 86400000) + 1);
  const ticketTypes = tickets(...f.prices);
  return {
    slug: f.slug, name: f.name, tagline: f.tagline, description: f.description,
    longDescription: `${f.description} ${f.name} проходить у місті ${f.city} (${f.venue}). Лайнап і розклад виступів орієнтовні й можуть змінюватися.`,
    poster: img(PHOTOS[f.photo % PHOTOS.length], 800),
    banner: img(PHOTOS[(f.photo + 1) % PHOTOS.length], 1920),
    gallery: [2, 3, 4, 5].map((k) => img(PHOTOS[(f.photo + k) % PHOTOS.length])),
    date: f.date, endDate: f.endDate, city: f.city, venue: f.venue, country: f.country, genres: f.genres,
    minPrice: Math.min(...ticketTypes.map((t) => t.price)), maxPrice: Math.max(...ticketTypes.map((t) => t.price)),
    currency: "UAH", rating: f.rating, reviewsCount: Math.round(f.attendees / 60),
    attendees: f.attendees, capacity: f.capacity, trending: !!f.trending, featured: !!f.featured,
    artists: lineup(f.headliners, f.main, f.support, days),
    ticketTypes,
    reviews: [
      { id: "r1", user: "Анна К.", rating: 5, date: "2026-08-02", text: "Атмосфера неймовірна, організація на висоті." },
      { id: "r2", user: "Дмитро П.", rating: 4, date: "2026-08-01", text: "Лайнап вогонь, черги на фудкорті могли б бути меншими." },
    ],
    faqs: COMMON_FAQ, organizer: f.organizer, ageRestriction: f.ageRestriction ?? "16+",
  };
}

export const FESTIVALS = [
  // ---- Україна ----
  fest({ slug: "atlas-festival-2027", name: "Atlas Festival", tagline: "Головний музичний фестиваль Києва", description: "Великий open-air на ВДНГ з українськими зірками та благодійною метою.", city: "Київ", venue: "ВДНГ", country: "Україна", date: "2027-07-10", endDate: "2027-07-12", genres: ["pop", "rock", "hip-hop"], prices: [1500, 3900, 7500, 12000], headliners: ["Океан Ельзи", "Jerry Heil"], main: ["Kalush Orchestra", "alyona alyona", "Go_A", "The Hardkiss"], support: ["Wellboy", "Мавка", "Latexfauna"], organizer: "Atlas", rating: 4.8, attendees: 90000, capacity: 120000, trending: true, featured: true, photo: 0 }),
  fest({ slug: "faine-misto-2027", name: "Файне Місто", tagline: "Рок, інді та свобода на Тернопільщині", description: "Один з найстаріших рок-фестивалів України з атмосферою табору біля води.", city: "Тернопіль", venue: "Аеродром «Тернопіль»", country: "Україна", date: "2027-07-23", endDate: "2027-07-26", genres: ["rock", "indie", "metal"], prices: [900, 2400, 4800, 8000], headliners: ["Жадан і Собаки", "Кому Вниз"], main: ["ONUKA", "Один в каное", "Fiinka", "Ziferblat"], support: ["Love'n'Joy", "Vivienne Mort"], organizer: "Файне Місто", rating: 4.7, attendees: 40000, capacity: 50000, trending: true, photo: 3 }),
  fest({ slug: "zaxidfest-2027", name: "Zaxidfest", tagline: "Літо, гори й гітари під Львовом", description: "Фестиваль у Родатичах з рок-, панк- і поп-сценами та великим кемпінгом.", city: "Родатичі", venue: "Поле «Захід»", country: "Україна", date: "2027-08-21", endDate: "2027-08-23", genres: ["rock", "pop", "indie"], prices: [1000, 2600, 5000, 8500], headliners: ["Бумбокс", "Антитіла"], main: ["Друга Ріка", "Kozak System", "Скай"], support: ["Tvorchi", "Sadsvit"], organizer: "Zaxidfest", rating: 4.6, attendees: 35000, capacity: 45000, photo: 6 }),
  fest({ slug: "bandershtat-2027", name: "Бандерштат", tagline: "Фестиваль українського духу", description: "Музика, лекторії, ярмарок майстрів і військово-патріотична програма на Волині.", city: "Луцьк", venue: "Урочище «Гаразджа»", country: "Україна", date: "2027-08-07", endDate: "2027-08-09", genres: ["folk", "rock"], prices: [700, 1800, 3500, 6000], headliners: ["Kozak System", "Тартак"], main: ["Плач Єремії", "Христина Соловій", "ДахаБраха"], support: ["Гайдамаки", "Курбасові"], organizer: "Бандерштат", rating: 4.7, attendees: 25000, capacity: 30000, photo: 9 }),
  fest({ slug: "respublica-2027", name: "Respublica", tagline: "Вільна республіка в стінах фортеці", description: "Мистецтво, музика й дискусії у середньовічному Кам'янці-Подільському.", city: "Кам'янець-Подільський", venue: "Стара фортеця", country: "Україна", date: "2027-09-04", endDate: "2027-09-06", genres: ["indie", "electronic", "folk"], prices: [800, 2100, 4200, 7000], headliners: ["ДахаБраха", "Vivienne Mort"], main: ["Курган & Agregat", "Ярмак", "Latexfauna"], support: ["Sasha Boole", "Dakooka"], organizer: "Respublica", rating: 4.8, attendees: 15000, capacity: 20000, featured: true, photo: 12 }),
  fest({ slug: "jazz-koktebel-2027", name: "Jazz Koktebel", tagline: "Джаз біля моря", description: "Фестиваль, що з 2015 року проходить в Одесі, з джазом, соулом та електронікою.", city: "Одеса", venue: "Морвокзал", country: "Україна", date: "2027-09-11", endDate: "2027-09-13", genres: ["jazz", "electronic"], prices: [1100, 2800, 5500, 9000], headliners: ["Jamala", "ONUKA"], main: ["Pianoбой", "Тінь Сонця", "Kyiv Jazz Orchestra"], support: ["Jazzforacat", "Mavka"], organizer: "Jazz Koktebel", rating: 4.6, attendees: 12000, capacity: 15000, ageRestriction: "12+", photo: 15 }),
  // ---- Європа ----
  fest({ slug: "tomorrowland-2027", name: "Tomorrowland", tagline: "Найвідоміший EDM-фестиваль світу", description: "Казкові декорації, понад 15 сцен і найкращі діджеї планети у бельгійському Бумі.", city: "Бум", venue: "De Schorre", country: "Бельгія", date: "2027-07-17", endDate: "2027-07-19", genres: ["electronic", "techno"], prices: [7900, 19500, 38000, 52000], headliners: ["Martin Garrix", "Armin van Buuren", "Swedish House Mafia"], main: ["Charlotte de Witte", "Amelie Lens", "Dimitri Vegas & Like Mike", "Afrojack"], support: ["Mathame", "Kevin de Vries"], organizer: "We Are One World", rating: 4.9, attendees: 200000, capacity: 400000, trending: true, featured: true, ageRestriction: "18+", photo: 16 }),
  fest({ slug: "primavera-sound-2027", name: "Primavera Sound", tagline: "Інді-стандарт Барселони", description: "Фестиваль на березі Середземного моря з найсильнішим альтернативним лайнапом Європи.", city: "Барселона", venue: "Parc del Fòrum", country: "Іспанія", date: "2027-06-04", endDate: "2027-06-06", genres: ["indie", "pop", "electronic"], prices: [6500, 14500, 29000, 41000], headliners: ["Massive Attack", "Fontaines D.C."], main: ["Wet Leg", "Bicep", "Arca", "IDLES"], support: ["Mount Kimbie", "Black Country, New Road"], organizer: "Primavera Sound", rating: 4.8, attendees: 250000, capacity: 270000, trending: true, ageRestriction: "18+", photo: 1 }),
  fest({ slug: "sziget-2027", name: "Sziget", tagline: "Острів свободи посеред Дунаю", description: "Тиждень музики, цирку й арт-інсталяцій на острові Обуда в Будапешті.", city: "Будапешт", venue: "Острів Обуда", country: "Угорщина", date: "2027-08-11", endDate: "2027-08-16", genres: ["pop", "rock", "electronic", "hip-hop"], prices: [4400, 15500, 27000, 36000], headliners: ["Imagine Dragons", "Twenty One Pilots"], main: ["Bring Me The Horizon", "Fred again..", "Rag'n'Bone Man", "Calvin Harris"], support: ["Bicep", "Nothing But Thieves"], organizer: "Sziget Cultural Management", rating: 4.7, attendees: 420000, capacity: 450000, featured: true, photo: 4 }),
  fest({ slug: "opener-2027", name: "Open'er", tagline: "Літо на аеродромі в Гдині", description: "Найбільший польський фестиваль з рок-, поп- і хіп-хоп хедлайнерами.", city: "Гдиня", venue: "Аеродром Гдиня-Косакова", country: "Польща", date: "2027-07-01", endDate: "2027-07-04", genres: ["rock", "pop", "hip-hop"], prices: [4200, 11500, 22000, 31000], headliners: ["Foo Fighters", "Dua Lipa"], main: ["Sam Fender", "Raye", "Kendrick Lamar", "Fontaines D.C."], support: ["Kaśka Sochacka", "Mata"], organizer: "Alter Art", rating: 4.7, attendees: 140000, capacity: 160000, trending: true, photo: 7 }),
  fest({ slug: "rock-werchter-2027", name: "Rock Werchter", tagline: "Легенда бельгійського року", description: "З 1975 року — культовий рок-фестиваль на полях Верхтера.", city: "Верхтер", venue: "Festivalpark", country: "Бельгія", date: "2027-07-02", endDate: "2027-07-05", genres: ["rock", "indie", "metal"], prices: [5300, 14000, 26000, 35000], headliners: ["Muse", "Arctic Monkeys"], main: ["Queens of the Stone Age", "Florence + The Machine", "Royal Blood", "The Kooks"], support: ["Wet Leg", "Shame"], organizer: "Live Nation Belgium", rating: 4.8, attendees: 150000, capacity: 160000, photo: 10 }),
  fest({ slug: "roskilde-2027", name: "Roskilde Festival", tagline: "Некомерційний фестиваль-місто", description: "Вісім днів музики й активізму, весь прибуток іде на благодійність.", city: "Роскілле", venue: "Dyrskuepladsen", country: "Данія", date: "2027-06-27", endDate: "2027-07-04", genres: ["rock", "electronic", "hip-hop", "indie"], prices: [5800, 16500, 30000, 39000], headliners: ["Bon Iver", "Tyler, The Creator"], main: ["Kraftwerk", "Little Simz", "Ezra Collective", "Mø"], support: ["Lowly", "Turnstile"], organizer: "Roskilde Festival Charity Society", rating: 4.7, attendees: 130000, capacity: 130000, photo: 13 }),
  fest({ slug: "pohoda-2027", name: "Pohoda", tagline: "Затишний фестиваль у Тренчині", description: "Камерний, але сильний фестиваль на аеродромі Тренчина з інді, джазом і класикою.", city: "Тренчин", venue: "Аеродром Тренчин", country: "Словаччина", date: "2027-07-09", endDate: "2027-07-11", genres: ["indie", "jazz", "classical", "electronic"], prices: [3900, 8900, 17000, 24000], headliners: ["Portishead", "Jamie xx"], main: ["Nils Frahm", "Kae Tempest", "Moderat", "ДахаБраха"], support: ["Floating Points", "Lianne La Havas"], organizer: "Pohoda", rating: 4.8, attendees: 30000, capacity: 30000, photo: 17 }),
  fest({ slug: "untold-2027", name: "Untold", tagline: "Магія Клуж-Напоки", description: "Найбільший електронний фестиваль Румунії на Central Park Arena.", city: "Клуж-Напока", venue: "Cluj Arena", country: "Румунія", date: "2027-08-06", endDate: "2027-08-09", genres: ["electronic", "techno", "pop"], prices: [4800, 12500, 24000, 33000], headliners: ["David Guetta", "Tiësto"], main: ["Alok", "Steve Aoki", "Anyma", "Hardwell"], support: ["Dubfire", "Argy"], organizer: "Untold Universe", rating: 4.6, attendees: 400000, capacity: 420000, ageRestriction: "18+", photo: 18 }),
];
