import { AVATAR, NAV } from "../lib/constants.js";

/** ส่วนหัวเว็บไซต์: โลโก้ + เมนู (จอคอม) + ปุ่มขยายตัวอักษร + ผู้ใช้ */
export function SiteHeader({ screen, go, user, toggleBig, logout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="logo" href="#" onClick={(e) => { e.preventDefault(); go("salary"); }}>
          <span className="mark">GPF</span>MoneyMap
        </a>
        <nav className="main-nav" aria-label="เมนูหลัก">
          {NAV.map((n) => (
            <button key={n.id} className={screen === n.id ? "on" : ""} onClick={() => go(n.id)}>
              {n.ti ? n.ti : <img src={AVATAR} alt="" />} {n.label}
            </button>
          ))}
        </nav>
        <div className="header-right">
          <button className="icon-btn" onClick={toggleBig} aria-label="ขยายตัวอักษร" title="ขยายตัวอักษร">ก+</button>
          <div className="user-chip">
            <span className="av">{user.short.slice(0, 1)}</span>
            <span className="name">{user.name}</span>
          </div>
          <button className="icon-btn" onClick={logout}>ออกจากระบบ</button>
        </div>
      </div>
    </header>
  );
}

/** แถบเมนูล่าง แสดงเฉพาะบนมือถือ (ควบคุมด้วย CSS) */
export function TabBar({ screen, go }) {
  return (
    <nav className="tabbar" aria-label="เมนูหลัก">
      {NAV.map((t) => (
        <button key={t.id} className={screen === t.id ? "on" : ""} onClick={() => go(t.id)}>
          {t.ti ? <span className="ti">{t.ti}</span> : <img src={AVATAR} alt="" />}
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export function PageHead({ title, sub, children }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
      {children}
    </div>
  );
}

export function MascotTip({ children, go }) {
  return (
    <div className="mascot-tip" onClick={() => go("chat")} role="button">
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

export function Stat({ lbl, val, sub, cls = "" }) {
  return (
    <div className="stat">
      <div className="lbl">{lbl}</div>
      <div className={`val ${cls}`}>{val}</div>
      {sub && <div className="lbl">{sub}</div>}
    </div>
  );
}
