export type Step = "seats" | "details" | "pay" | "success";
export type OrderLine = { key: string; label: string; total: number };
export type Holder = { name: string; email: string; phone: string };
