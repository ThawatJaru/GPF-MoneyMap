const BASE = import.meta.env.BASE_URL;
export const AVATAR = `${BASE}assets/nong-unjai-avatar.jpg`;
export const MASCOT = `${BASE}assets/nong-unjai.jpg`;

/** เมนูหลักของเว็บไซต์ (ใช้ทั้ง navbar บนจอคอม และแถบเมนูล่างบนมือถือ) */
export const NAV = [
  { id: "salary", ti: "🏠", label: "ภาพรวม", full: "ภาพรวมเงินเดือน" },
  { id: "debt", ti: "📊", label: "หนี้", full: "ภาระหนี้" },
  { id: "plan", ti: "🧮", label: "วางแผน", full: "วางแผนการเงิน" },
  { id: "retire", ti: "🌅", label: "เกษียณ", full: "จำลองการเกษียณ" },
  { id: "chat", ti: null, label: "น้องอุ่นใจ", full: "น้องอุ่นใจ" },
];
