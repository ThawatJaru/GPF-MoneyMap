import { CONSENT_SOURCES } from "../data.js";
import { Topbar, NextBar } from "../components/ui.jsx";

export default function Consent({ s, update, go, toggleBig }) {
  const ok = s.agree && CONSENT_SOURCES.filter((c) => c.required).every((c) => s.consent[c.id]);
  const toggle = (id, on) => update((prev) => ({ consent: { ...prev.consent, [id]: on } }));

  return (
    <>
      <Topbar title="ความยินยอมเชื่อมข้อมูล" screen="consent" go={go} toggleBig={toggleBig} />
      <section className="content fade">
        <div className="alert info">
          <span className="ico">🛡️</span>
          <div>ยืนยันตัวตนสำเร็จ ✅<br /><span className="small">เลือกได้ว่าจะให้ MoneyMap ใช้ข้อมูลส่วนใดบ้าง เปลี่ยนแปลงหรือยกเลิกได้ทุกเมื่อ</span></div>
        </div>
        <div className="card">
          <h3>เลือกข้อมูลที่ยินยอมให้เชื่อมต่อ</h3>
          {CONSENT_SOURCES.map((c) => (
            <div className="consent-item" key={c.id}>
              <div className="ci">{c.icon}</div>
              <div className="ct">
                <b>{c.title}</b> {c.required && <span className="badge info">จำเป็น</span>}
                <div className="small muted">จาก {c.from}</div>
              </div>
              <label className="switch">
                <input type="checkbox" checked={!!s.consent[c.id]} disabled={c.required} onChange={(e) => toggle(c.id, e.target.checked)} />
                <span />
              </label>
            </div>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={s.agree} onChange={(e) => update({ agree: e.target.checked })} />
          <span>ข้าพเจ้ายินยอมให้ใช้ข้อมูลข้างต้นเพื่อวิเคราะห์และวางแผนการเงิน ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)</span>
        </label>
      </section>
      <NextBar label="ยินยอมและดำเนินการต่อ" onClick={() => go("salary")} disabled={!ok} />
    </>
  );
}
