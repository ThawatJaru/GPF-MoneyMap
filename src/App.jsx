import { useMemo, useState } from "react";
import { PERSONAS, CONSENT_SOURCES } from "./data.js";
import { salarySummary, simulateDebts, retirementSim } from "./lib/calc.js";
import { QUICK_CHIPS } from "./lib/chatbot.js";
import { SiteHeader, TabBar } from "./components/ui.jsx";
import Login from "./screens/Login.jsx";
import Consent from "./screens/Consent.jsx";
import Salary from "./screens/Salary.jsx";
import Debt from "./screens/Debt.jsx";
import Plan from "./screens/Plan.jsx";
import Retire from "./screens/Retire.jsx";
import Chat from "./screens/Chat.jsx";

/** หน้าที่ต้องเข้าสู่ระบบแล้ว (มี header + เมนู) */
const PAGES = { salary: Salary, debt: Debt, plan: Plan, retire: Retire, chat: Chat };

/** state เริ่มต้นของผู้ใช้แต่ละคน */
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
  const go = (screen) => { update({ screen }); window.scrollTo(0, 0); };
  const login = (personaKey) => { update({ ...personaState(personaKey), screen: "consent" }); window.scrollTo(0, 0); };
  const logout = () => setS(initial);
  const toggleBig = () => document.documentElement.classList.toggle("big");

  if (s.screen === "login") return <Login onLogin={login} />;
  if (s.screen === "consent") return <Consent s={s} update={update} go={go} user={c.p} />;

  const Page = PAGES[s.screen];
  return (
    <>
      <SiteHeader screen={s.screen} go={go} user={c.p} toggleBig={toggleBig} logout={logout} />
      <main className="page">
        <Page key={s.screen} s={s} c={c} update={update} go={go} />
      </main>
      <footer className="site-footer">GPF MoneyMap · ต้นแบบเพื่อการสาธิต GPF Hackathon 2026 · ตัวเลขเป็นข้อมูลจำลองและการประมาณการ</footer>
      <TabBar screen={s.screen} go={go} />
    </>
  );
}
