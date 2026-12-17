/* สูตรคำนวณ (ใช้สำหรับการสาธิต — ตัวเลขเป็นการประมาณการ) */

export const sum = (arr, key = "amount") => arr.reduce((s, x) => s + x[key], 0);
export const fmt = (n) => Math.round(n).toLocaleString("th-TH");
export const baht = (n) => fmt(n) + " บาท";

/** ภาพรวมเงินเดือน */
export function salarySummary(p) {
  const gross = sum(p.income);
  const deduct = sum(p.deductions);
  const debtPay = sum(p.debts, "payment");
  const net = gross - deduct - debtPay;
  return { gross, deduct, debtPay, net, netPct: (net / gross) * 100 };
}

/**
 * จำลองการผ่อนหนี้รายเดือน
 * extra    = เงินโปะเพิ่มต่อเดือน
 * rollover = นำค่างวดของหนี้ที่ปิดแล้วไปโปะหนี้ก้อนถัดไป (ดอกเบี้ยสูงก่อน)
 * snapAt   = เดือนที่ต้องการดูยอดคงเหลือ (เช่น วันเกษียณ)
 */
export function simulateDebts(debts, { extra = 0, rollover = false, snapAt = 0 } = {}) {
  const list = debts.map((d) => ({ ...d, bal: d.balance, paidMonth: null }));
  let totalInterest = 0;
  let snap = null;
  let month = 0;
  const MAX = 600;
  while (month < MAX && list.some((d) => d.bal > 0.5)) {
    if (month === snapAt) snap = list.map((d) => ({ id: d.id, bal: d.bal }));
    month++;
    let pool = extra;
    for (const d of list) {
      if (d.bal <= 0.5) { if (rollover) pool += d.payment; continue; }
      const interest = (d.bal * d.rate) / 100 / 12;
      totalInterest += interest;
      d.bal += interest;
      const pay = Math.min(d.payment, d.bal);
      d.bal -= pay;
      if (rollover) pool += d.payment - pay;
      if (d.bal <= 0.5) { d.bal = 0; d.paidMonth = month; }
    }
    // โปะหนี้ดอกเบี้ยสูงสุดก่อน
    const order = list.filter((d) => d.bal > 0).sort((a, b) => b.rate - a.rate);
    for (const d of order) {
      if (pool <= 0) break;
      const pay = Math.min(pool, d.bal);
      d.bal -= pay;
      pool -= pay;
      if (d.bal <= 0.5) { d.bal = 0; d.paidMonth = month; }
    }
  }
  if (snap === null) snap = list.map((d) => ({ id: d.id, bal: month >= snapAt ? 0 : d.bal }));
  const balAt = Object.fromEntries(snap.map((s) => [s.id, s.bal]));
  const remainingAtSnap = snap.reduce((s, x) => s + x.bal, 0);
  const paymentAtSnap = list.reduce((s, d) => s + (balAt[d.id] > 0 ? d.payment : 0), 0);
  return {
    payoffMonth: month >= MAX ? null : month,
    totalInterest,
    perDebt: list.map((d) => ({ id: d.id, paidMonth: d.paidMonth, balAtSnap: balAt[d.id] })),
    remainingAtSnap,
    paymentAtSnap,
  };
}

export function monthsText(m) {
  if (m === null) return "ไม่สามารถปิดได้";
  const y = Math.floor(m / 12), mm = m % 12;
  return (y ? y + " ปี " : "") + (mm ? mm + " เดือน" : y ? "" : "0 เดือน");
}

/**
 * จำลองการเกษียณ
 * - สมาชิก กบข. สะสม 3% + รัฐสมทบ 3% + เงินชดเชย 2% (เฉพาะผู้เลือกรับบำนาญ)
 * - บำนาญ = เงินเดือนเฉลี่ย 60 เดือนสุดท้าย × อายุราชการ ÷ 50 (ไม่เกิน 70% ของเงินเดือนเฉลี่ย)
 * - บำเหน็จ = เงินเดือนเดือนสุดท้าย × อายุราชการ
 */
export function retirementSim(p, { retAge = 60, growth = 3, ret = 4, choice = "pension", debtSim }) {
  const base = p.income[0].amount; // เงินเดือน (ไม่รวมเงินเพิ่ม)
  const months = Math.max(0, (retAge - p.age) * 12);
  const years = retAge - p.startAge;
  const sal = (m) => base * Math.pow(1 + growth / 100, Math.floor(m / 12));

  const lastSalary = sal(months - 1);
  let avg60 = 0;
  for (let m = months - 60; m < months; m++) avg60 += sal(m);
  avg60 /= 60;

  const rate = 0.03 + 0.03 + (choice === "pension" ? 0.02 : 0);
  let bal = p.gpfBalance;
  const series = [{ age: p.age, bal }];
  for (let m = 0; m < months; m++) {
    bal = bal * (1 + ret / 100 / 12) + sal(m) * rate;
    if ((m + 1) % 12 === 0) series.push({ age: p.age + (m + 1) / 12, bal });
  }

  const pension = Math.min((avg60 * years) / 50, avg60 * 0.7);
  const lump = lastSalary * years;
  const debtLeft = debtSim.remainingAtSnap;
  const debtPay = debtSim.paymentAtSnap;
  const gpfMonthly = bal / 240; // ถ้าทยอยใช้เงิน กบข. 20 ปี

  let netMonthly;
  if (choice === "pension") netMonthly = pension + gpfMonthly - debtPay;
  else netMonthly = Math.max(0, lump + bal - debtLeft) / 240;

  return { months, years, lastSalary, avg60, gpf: bal, series, pension, lump, debtLeft, debtPay, gpfMonthly, netMonthly, replace: (netMonthly / lastSalary) * 100 };
}
