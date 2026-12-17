import { useMemo, useState } from "react";
import { PERSONAS, CONSENT_SOURCES } from "./data.js";
import { salarySummary, simulateDebts, retirementSim } from "./lib/calc.js";
import { QUICK_CHIPS } from "./lib/chatbot.js";
import { STEPS } from "./lib/constants.js";
import Login from "./screens/Login.jsx";
import Consent from "./screens/Consent.jsx";
import Salary from "./screens/Salary.jsx";
import Debt from "./screens/Debt.jsx";
import Plan from "./screens/Plan.jsx";
import Retire from "./screens/Retire.jsx";
import Chat from "./screens/Chat.jsx";

const SCREENS = { login: Login, consent: Consent, salary: Salary, debt: Debt, plan: Plan, retire: Retire, chat: Chat };

/** state เริ่มต้นของผู้ใช้เดโมแต่ละคน */
function personaState(personaKey) {
  const p = PERSONAS[personaKey];
  return {
    personaKey,
    expenses: Object.fromEntries(p.expenses.map((e) => [e.id, e.amount])),
    extraPay: 0,
    consent: Object.fromEntries(CONSENT_SOURCES.map((c) => [c.id, true])),
    agree: false,
    goals: [],
    chat: [],
    chips: QUICK_CHIPS,
  };
}

const initial = {
  screen: "login",
  retAge: 60,
  growth: 3,
  ret: 4,
  choice: "pension",
  ...personaState("senior"),
};

/** คำนวณทุกอย่างจาก state (ทุกหน้าใช้ร่วมกัน) */
function compute(s) {
  const p = PERSONAS[s.personaKey];
  const sal = salarySummary(p);
  const monthsToRet = Math.max(0, (s.retAge - p.age) * 12);
  const base = simulateDebts(p.debts, { snapAt: monthsToRet });
  const plan = simulateDebts(p.debts, { extra: s.extraPay, rollover: true, snapAt: monthsToRet });
  const expTotal = Object.values(s.expenses).reduce((a, b) => a + b, 0);
  const leftover = sal.net - expTotal - s.extraPay;
  const opts = { retAge: s.retAge, growth: s.growth, ret: s.ret, debtSim: plan };
  const retP = retirementSim(p, { ...opts, choice: "pension" });
  const retL = retirementSim(p, { ...opts, choice: "lump" });
  return { p, sal, base, plan, expTotal, leftover, monthsToRet, retP, retL, ret: s.choice === "pension" ? retP : retL };
}

export default function App() {
  const [s, setS] = useState(initial);
  const c = useMemo(() => compute(s), [s]);

  const update = (patch) => setS((prev) => ({ ...prev, ...(typeof patch === "function" ? patch(prev) : patch) }));
  const go = (screen) => update({ screen });
  const setPersona = (key) => update(personaState(key));
  const toggleBig = () => document.documentElement.classList.toggle("big");

  const Screen = SCREENS[s.screen];
  const ctx = { s, c, update, go, setPersona, toggleBig };

  return (
    <div className="stage">
      <aside className="side-note">
        <h1>GPF MoneyMap</h1>
        <p>ต้นแบบสาธิต (Prototype) สำหรับ GPF Hackathon 2026 — ข้อมูลทั้งหมดเป็นข้อมูลจำลอง</p>
        <p><b>เส้นทางการสาธิต</b> (คลิกเพื่อข้ามไปขั้นตอนนั้น)</p>
        <ol>
          {STEPS.map((st) => (
            <li key={st.id} onClick={() => go(st.id)}>{st.title}</li>
          ))}
        </ol>
        <p className="small">กด <b>ก+</b> มุมขวาบนเพื่อขยายตัวอักษร</p>
      </aside>
      <main className="phone">
        {/* key ทำให้หน้าใหม่เล่นแอนิเมชันและเลื่อนกลับขึ้นบนสุด */}
        <Screen key={s.screen} {...ctx} />
      </main>
    </div>
  );
}
