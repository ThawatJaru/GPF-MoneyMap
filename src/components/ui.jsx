import { AVATAR, STEPS, TABS, stepOf, stepTarget } from "../lib/constants.js";

export function Topbar({ title, screen, go, toggleBig }) {
  const n = stepOf(screen);
  return (
    <header className="topbar">
      <div className="topbar-row">
        <h2>{title}</h2>
        <button className="icon-btn" onClick={toggleBig} aria-label="ขยายตัวอักษร">ก+</button>
        <button className="icon-btn" onClick={() => go("login")} aria-label="ออกจากระบบ">ออก</button>
      </div>
      <StepDots n={n} go={go} />
      <div className="step-label">
        ขั้นตอน {n}/6 · {STEPS[n - 1].title} · <span style={{ opacity: 0.75 }}>ข้อมูลจำลอง</span>
      </div>
    </header>
  );
}

export function StepDots({ n, go }) {
  return (
    <div className="steps">
      {STEPS.map((s) => (
        <button
          key={s.id}
          className={s.n === n ? "on" : s.n < n ? "done" : ""}
          onClick={() => go(stepTarget(s.id))}
          aria-label={`ขั้นตอน ${s.n}`}
        />
      ))}
    </div>
  );
}

export function TabBar({ screen, go }) {
  return (
    <nav className="tabbar">
      {TABS.map((t) => (
        <button key={t.id} className={screen === t.id ? "on" : ""} onClick={() => go(t.id)}>
          {t.ti ? <span className="ti">{t.ti}</span> : <img src={AVATAR} alt="" />}
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export function NextBar({ label, onClick, disabled }) {
  return (
    <div className="next-bar">
      <button className="btn" onClick={onClick} disabled={disabled}>{label}</button>
    </div>
  );
}

export function MascotTip({ children, go }) {
  return (
    <div className="mascot-tip" onClick={() => go("chat")}>
      <img src={AVATAR} alt="น้องอุ่นใจ" />
      <p><b>น้องอุ่นใจ:</b> {children}</p>
    </div>
  );
}

export function Row({ label, value, className }) {
  return (
    <div className="row">
      <span>{label}</span>
      <b className={className}>{value}</b>
    </div>
  );
}

export function Bar({ pct, color }) {
  return (
    <div className="bar">
      <div style={{ width: `${Math.max(0, Math.min(100, pct))}%`, background: color }} />
    </div>
  );
}

export function Slider({ label, display, ...input }) {
  return (
    <div className="slider">
      <div className="sh"><span>{label}</span><b>{display}</b></div>
      <input type="range" aria-label={typeof label === "string" ? label : undefined} {...input} />
    </div>
  );
}
