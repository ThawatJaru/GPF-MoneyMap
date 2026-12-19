import { fmt, baht, monthsText } from "../lib/calc.js";
import { PageHead, MascotTip, Slider, Stat } from "../components/ui.jsx";

const HERO_BG = {
  bad: "linear-gradient(135deg,#b42323,#e05050)",
  warn: "linear-gradient(135deg,#c46f00,#f0a020)",
  ok: "linear-gradient(135deg,#0e8a45,#22b866)",
};

export default function Plan({ s, c, update, go }) {
  const { p, sal, base, plan, expTotal, leftover } = c;
  const maxExtra = s.personaKey === "senior" ? 10000 : 3000;
  const savedMonths = base.payoffMonth && plan.payoffMonth ? base.payoffMonth - plan.payoffMonth : 0;
  const savedInt = Math.max(0, base.totalInterest - plan.totalInterest);
  const level = leftover < 0 ? "bad" : leftover < 2000 ? "warn" : "ok";
  const setExpense = (id, v) => update((prev) => ({ expenses: { ...prev.expenses, [id]: v } }));

  return (
    <div className="fade">
      <PageHead title="วางแผนกระแสเงินสด" sub="ลองปรับรายจ่ายและเงินโปะหนี้ แล้วดูเงินเหลือใช้จริงทันที" />

      <div className="hero" style={{ background: HERO_BG[level] }}>
        <div className="hero-main">
          <div className="muted small">เงินเหลือใช้จริงต่อเดือน</div>
          <div className="big-num">{baht(leftover)}</div>
          <div className="muted small">เงินสุทธิ {fmt(sal.net)} − ค่าใช้จ่าย {fmt(expTotal)} − โปะหนี้ {fmt(s.extraPay)}</div>
        </div>
      </div>
      {leftover < 0 && (
        <div className="alert bad"><span className="ico">⚠️</span><div>รายจ่ายเกินรายได้ ลองลดค่าใช้จ่ายหรือลดเงินโปะหนี้ลงนะครับ</div></div>
      )}

      <div className="cols">
        <div className="card">
          <h3>ปรับรายจ่ายต่อเดือน</h3>
          {p.expenses.map((e) => (
            <Slider key={e.id} label={`${e.icon} ${e.name}`} display={fmt(s.expenses[e.id])}
              min={e.min} max={e.max} step={500} value={s.expenses[e.id]}
              onChange={(ev) => setExpense(e.id, +ev.target.value)} />
          ))}
        </div>

        <div>
          <div className="card">
            <h3>💪 โปะหนี้เพิ่มต่อเดือน</h3>
            <div className="slider" style={{ border: 0 }}>
              <div className="sh">
                <span className="small muted">โปะหนี้ดอกเบี้ยสูงก่อน และนำค่างวดที่ปิดแล้วไปโปะต่อ</span>
                <b className="blue">{fmt(s.extraPay)}</b>
              </div>
              <input type="range" aria-label="เงินโปะหนี้" min={0} max={maxExtra} step={500} value={s.extraPay}
                onChange={(ev) => update({ extraPay: +ev.target.value })} />
            </div>
            <div className="grid2">
              <Stat lbl="ปิดหนี้ทั้งหมดใน" val={monthsText(plan.payoffMonth)} sub={savedMonths > 0 ? `เร็วขึ้น ${monthsText(savedMonths)}` : "ตามแผนเดิม"} />
              <Stat lbl="ประหยัดดอกเบี้ย" val={fmt(savedInt)} cls="green" sub="บาท" />
              <Stat lbl="หนี้เหลือตอนเกษียณ" val={fmt(plan.remainingAtSnap)} cls={plan.remainingAtSnap > 0 ? "red" : "green"} sub={`เดิม ${fmt(base.remainingAtSnap)}`} />
              <Stat lbl="ดอกเบี้ยรวม" val={fmt(plan.totalInterest)} sub={`เดิม ${fmt(base.totalInterest)}`} />
            </div>
            <div className="small muted" style={{ marginTop: 10 }}>
              * เทียบกับการผ่อนตามปกติ ซึ่งไม่โปะเพิ่ม และไม่นำค่างวดของหนี้ที่ปิดแล้วไปโปะต่อ
              {s.extraPay === 0 && savedInt > 0 && " · แม้ยังไม่โปะเพิ่ม แค่นำค่างวดของหนี้ที่ปิดแล้วไปโปะหนี้ก้อนถัดไปก็ช่วยประหยัดได้"}
            </div>
          </div>
          <MascotTip go={go}>
            {savedInt > 0
              ? `เยี่ยมเลยครับ! โปะเพิ่มเดือนละ ${fmt(s.extraPay)} ช่วยประหยัดดอกเบี้ยได้ ${fmt(savedInt)} บาท 🎉`
              : "ลองเลื่อน “โปะหนี้เพิ่ม” ดูนะครับ จะเห็นว่าปิดหนี้ได้เร็วขึ้นเท่าไร"}
          </MascotTip>
        </div>
      </div>
    </div>
  );
}
