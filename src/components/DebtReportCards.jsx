import { fmt, sum, monthsText } from "../lib/calc.js";

/**
 * รายงานสรุปภาระหนี้ แบบที่ 2: "การ์ดสรุป" (อ่านง่าย เน้นตัวเลขสำคัญ และแถบเวลาปิดหนี้)
 * แสดงเฉพาะตอนพิมพ์ เหมือน DebtReport.jsx
 */
export default function DebtReportCards({ s, c }) {
  const { p, sal, base, plan, monthsToRet } = c;
  const total = sum(p.debts, "balance");
  const sorted = [...p.debts].sort((a, b) => b.rate - a.rate);
  const today = new Date().toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
  const hasPlan = s.extraPay > 0;
  const left = base.remainingAtSnap;
  // สเกลของแถบเวลา: ยาวสุด = max(ระยะถึงเกษียณ, หนี้ก้อนที่นานที่สุด)
  const span = Math.max(monthsToRet, base.payoffMonth || 0, 12);
  const retPos = (monthsToRet / span) * 100;

  return (
    <article className="print-only rc">
      <header className="rc-band">
        <div>
          <div className="rc-logo"><span className="mark">GPF</span> MoneyMap</div>
          <h1>สรุปภาระหนี้ของฉัน</h1>
          <div className="rc-who">{p.name} · {p.position}</div>
        </div>
        <div className="rc-date">ออกรายงาน<br /><b>{today}</b></div>
      </header>

      <section className="rc-kpis">
        <div className="rc-kpi"><span>ยอดหนี้รวม</span><b className="red">{fmt(total)}</b><small>บาท · {p.debts.length} รายการ</small></div>
        <div className="rc-kpi"><span>ผ่อนต่อเดือน</span><b>{fmt(sal.debtPay)}</b><small>บาท · {Math.round((sal.debtPay / sal.gross) * 100)}% ของรายได้</small></div>
        <div className="rc-kpi"><span>เงินเดือนคงเหลือ</span><b className={sal.netPct >= 30 ? "green" : "red"}>{fmt(sal.net)}</b><small>บาท · {Math.round(sal.netPct)}% {sal.netPct >= 30 ? "ผ่านเกณฑ์ 30%" : "ต่ำกว่าเกณฑ์ 30%"}</small></div>
        <div className="rc-kpi"><span>ดอกเบี้ยรวม*</span><b className="orange">{fmt(base.totalInterest)}</b><small>บาท ถ้าผ่อนตามปกติ</small></div>
      </section>

      <div className={`rc-alert ${left > 0 ? "bad" : "ok"}`}>
        {left > 0
          ? <>⚠️ <b>เมื่อเกษียณ (อายุ {s.retAge} ปี) คาดว่าจะยังมีหนี้ {fmt(left)} บาท</b> และต้องผ่อนต่อเดือนละ {fmt(base.paymentAtSnap)} บาท</>
          : <>✅ <b>หนี้ทั้งหมดจะหมดก่อนเกษียณ</b> ภายใน {monthsText(base.payoffMonth)}</>}
      </div>

      <section>
        <h2>หนี้แต่ละรายการ และระยะเวลาที่จะปิดได้</h2>
        <div className="rc-legend"><i className="ok" /> ปิดได้ก่อนเกษียณ <i className="bad" /> ยังเหลือหลังเกษียณ <span className="rc-ret-mark" /> วันเกษียณ</div>
        {sorted.map((d) => {
          const r = base.perDebt.find((x) => x.id === d.id);
          const bad = r.balAtSnap > 0;
          const w = Math.min(100, ((r.paidMonth ?? span) / span) * 100);
          return (
            <div className="rc-debt" key={d.id}>
              <div className="rc-debt-top">
                <b>{d.name}</b>
                <span className="rc-chip">{d.rate}% ต่อปี</span>
                <span className="rc-via">{d.via}</span>
              </div>
              <div className="rc-nums">
                <span>คงเหลือ <b>{fmt(d.balance)}</b> บาท</span>
                <span>ผ่อน <b>{fmt(d.payment)}</b> บาท/เดือน</span>
                <span>ปิดได้ใน <b>{monthsText(r.paidMonth)}</b></span>
                <span className={bad ? "red" : "green"}>{bad ? `เหลือตอนเกษียณ ${fmt(r.balAtSnap)} บาท` : "หมดก่อนเกษียณ ✓"}</span>
              </div>
              <div className="rc-track">
                <div className={`rc-fill ${bad ? "bad" : "ok"}`} style={{ width: `${w}%` }} />
                <div className="rc-ret" style={{ left: `${retPos}%` }} />
              </div>
            </div>
          );
        })}
      </section>

      {hasPlan && (
        <section>
          <h2>ถ้าทำตามแผน (โปะเพิ่มเดือนละ {fmt(s.extraPay)} บาท)</h2>
          <div className="rc-plan">
            <div><span>ปลดหนี้ได้เร็วขึ้น</span><b className="green">{monthsText(Math.max(0, base.payoffMonth - plan.payoffMonth))}</b><small>{monthsText(base.payoffMonth)} → {monthsText(plan.payoffMonth)}</small></div>
            <div><span>ประหยัดดอกเบี้ย</span><b className="green">{fmt(base.totalInterest - plan.totalInterest)}</b><small>บาท</small></div>
            <div><span>หนี้ตอนเกษียณลดลง</span><b className="green">{fmt(base.remainingAtSnap - plan.remainingAtSnap)}</b><small>{fmt(base.remainingAtSnap)} → {fmt(plan.remainingAtSnap)} บาท</small></div>
          </div>
        </section>
      )}

      <footer className="report-foot">
        <p>* ประมาณการจากการผ่อนชำระตามค่างวดปัจจุบัน คิดดอกเบี้ยแบบลดต้นลดดอกรายเดือน ตัวเลขจริงอาจแตกต่างตามเงื่อนไขของผู้ให้กู้แต่ละราย</p>
        <p>เอกสารนี้จัดทำโดยระบบ GPF MoneyMap (ต้นแบบเพื่อการสาธิต) ใช้ข้อมูลจำลอง ไม่ใช่เอกสารรับรองทางการเงิน</p>
      </footer>
    </article>
  );
}
