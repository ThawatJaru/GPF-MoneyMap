const BASE = import.meta.env.BASE_URL;
export const AVATAR = `${BASE}assets/nong-unjai-avatar.jpg`;
export const MASCOT = `${BASE}assets/nong-unjai.jpg`;

export const STEPS = [
  { id: "login", n: 1, title: "เข้าสู่ระบบและยืนยันตัวตน" },
  { id: "salary", n: 2, title: "ภาพรวมเงินเดือน" },
  { id: "debt", n: 3, title: "ตรวจสอบภาระหนี้" },
  { id: "plan", n: 4, title: "วางแผนกระแสเงินสด" },
  { id: "retire", n: 5, title: "จำลองการเกษียณ" },
  { id: "chat", n: 6, title: "ปรึกษาน้องอุ่นใจ" },
];

export const TABS = [
  { id: "salary", ti: "🏠", label: "ภาพรวม" },
  { id: "debt", ti: "📊", label: "หนี้" },
  { id: "plan", ti: "🧮", label: "วางแผน" },
  { id: "retire", ti: "🌅", label: "เกษียณ" },
  { id: "chat", ti: null, label: "น้องอุ่นใจ" },
];

export const stepOf = (screen) =>
  screen === "consent" ? 1 : (STEPS.find((s) => s.id === screen) || STEPS[0]).n;

// ปุ่มขั้นตอนที่ 1 พาไปหน้าความยินยอม (เพราะเข้าสู่ระบบแล้ว)
export const stepTarget = (id) => (id === "login" ? "consent" : id);
