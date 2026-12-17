import { CONSENT_SOURCES } from "../data.js";

export default function Consent({ s, update, go, user }) {
  const ok = s.agree && CONSENT_SOURCES.filter((c) => c.required).every((c) => s.consent[c.id]);
  const toggle = (id, on) => update((prev) => ({ consent: { ...prev.consent, [id]: on } }));

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <span className="logo"><span className="mark">GPF</span>MoneyMap</span>
          <div className="header-right">
            <button className="icon-btn" onClick={() => go("login")}>ยกเลิก</button>
          </div>
        </div>
      </header>
      <main className="page">
        <div className="narrow fade">
          <div className="page-head">
            <h1>ยินยอมการเชื่อมต่อข้อมูล</h1>
            <p>สวัสดีครับ {user.name} · เลือกได้ว่าจะให้ MoneyMap ใช้ข้อมูลส่วนใดบ้าง เปลี่ยนแปลงหรือยกเลิกได้ทุกเมื่อในภายหลัง</p>
          </div>
          <div className="card">
            {CONSENT_SOURCES.map((c) => (
              <div className="consent-item" key={c.id}>
                <div className="ci">{c.icon}</div>
                <div className="ct">
                  <b>{c.title}</b> {c.required && <span className="badge info">จำเป็น</span>}
                  <div className="small muted">จาก {c.from}</div>
                </div>
                <label className="switch">
                  <input type="checkbox" aria-label={c.title} checked={!!s.consent[c.id]} disabled={c.required}
                    onChange={(e) => toggle(c.id, e.target.checked)} />
                  <span />
                </label>
              </div>
            ))}
          </div>
          <label className="check">
            <input type="checkbox" checked={s.agree} onChange={(e) => update({ agree: e.target.checked })} />
            <span>ข้าพเจ้ายินยอมให้ใช้ข้อมูลข้างต้นเพื่อวิเคราะห์และวางแผนการเงิน ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)</span>
          </label>
          <button className="btn" onClick={() => go("salary")} disabled={!ok}>ยินยอมและเข้าสู่ระบบ</button>
        </div>
      </main>
    </>
  );
}
