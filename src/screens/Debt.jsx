import { fmt, baht, sum, monthsText } from "../lib/calc.js";
import { PageHead, Bar } from "../components/ui.jsx";
import { useState } from "react";
import DebtReport from "../components/DebtReport.jsx";
import DebtReportCards from "../components/DebtReportCards.jsx";

export default function Debt({ s, c, go }) {
  const { p, sal, base, monthsToRet } = c;
  const total = sum(p.debts, "balance");
  const left = base.remainingAtSnap;
  const maxBal = Math.max(...p.debts.map((d) => d.balance));
  const sorted = [...p.debts].sort((a, b) => b.rate - a.rate);

  const [style, setStyle] = useState("cards"); // รูปแบบรายงาน: cards | table

  // เปิดหน้าต่างพิมพ์ของเบราว์เซอร์ (เลือก "บันทึกเป็น PDF" ได้) พร้อมตั้งชื่อไฟล์
  const printReport = () => {
    const old = document.title;
    const date = new Date().toISOString().slice(0, 10);
    document.title = `รายงานภาระหนี้_${p.short}_${date}`;
    window.print();
    document.title = old;
  };

  return (
    <>
    <div className="fade screen-only">
      <div className="head-row">
        <PageHead title="ภาระหนี้ของฉัน" sub="ยอดหนี้ทั้งหมด ค่าผ่อนต่อเดือน และหนี้ที่คาดว่าจะเหลือเมื่อเกษียณ" />
        <div className="print-tools">
          <select value={style} onChange={(e) => setStyle(e.target.value)} aria-label="รูปแบบรายงาน">
            <option value="cards">รูปแบบ: การ์ดสรุป</option>
            <option value="table">รูปแบบ: ตารางเอกสาร</option>
          </select>
          <button className="btn inline print-btn" onClick={printReport}>🖨️ พิมพ์ / บันทึก PDF</button>
        </div>
      </div>

      <div className="cols-3" style={{ marginBottom: 18 }}>
        <div className="card" style={{ margin: 0 }}>
          <div className="small muted">ยอดหนี้ทั้งหมด</div>
          <div className="mid-num red">{baht(total)}</div>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <div className="small muted">ผ่อนต่อเดือน</div>
          <div className="mid-num">{baht(sal.debtPay)}</div>
          <div className="small muted">{Math.round((sal.debtPay / sal.gross) * 100)}% ของรายได้</div>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <div className="small muted">ดอกเบี้ยรวมที่ต้องจ่าย (ผ่อนตามปกติ)</div>
          <div className="mid-num orange">{baht(base.totalInterest)}</div>
        </div>
      </div>

      <div className={`alert ${left > 0 ? "bad" : "ok"}`}>
        <span className="ico">{left > 0 ? "⚠️" : "✅"}</span>
        {left > 0 ? (
          <div>
            <b>คาดว่าจะมีหนี้เหลือเมื่อเกษียณ (อายุ {s.retAge} ปี)</b>
            <div className="mid-num red">{baht(left)}</div>
            <span className="small">และยังต้องผ่อนต่อเดือนละ {baht(base.paymentAtSnap)} หลังเกษียณ · </span>
            <button className="link-btn small" onClick={() => go("plan")}>ลองวางแผนปิดหนี้ให้เร็วขึ้น →</button>
          </div>
        ) : (
          <div>
            <b>หนี้ทั้งหมดจะหมดก่อนเกษียณ</b>
            <div className="small">ปิดหนี้ครบใน {monthsText(base.payoffMonth)} (อีก {Math.round(monthsToRet / 12)} ปีจะเกษียณ)</div>
          </div>
        )}
      </div>

      <div className="card">
        <h3>รายการหนี้ (เรียงตามอัตราดอกเบี้ยจากสูงไปต่ำ)</h3>
        <div className="cols" style={{ gap: "0 32px" }}>
          {sorted.map((d) => {
            const r = base.perDebt.find((x) => x.id === d.id);
            const bad = r.balAtSnap > 0;
            return (
              <div className="debt" key={d.id}>
                <div className="debt-head">
                  <span className="di">{d.icon}</span>
                  <span className="dn">{d.name}</span>
                  <span className={`badge ${d.rate >= 10 ? "bad" : d.rate >= 5 ? "warn" : "info"}`}>{d.rate}% ต่อปี</span>
                </div>
                <Bar pct={(d.balance / maxBal) * 100} color={bad ? "var(--red)" : "var(--blue)"} />
                <div className="meta">
                  <span>คงเหลือ <b style={{ color: "var(--text)" }}>{fmt(d.balance)}</b> บาท</span>
                  <span>ผ่อน {fmt(d.payment)}/เดือน</span>
                </div>
                <div className="meta">
                  <span>ปิดได้ใน {monthsText(r.paidMonth)}</span>
                  <span className={bad ? "red" : "green"}>{bad ? `เหลือตอนเกษียณ ${fmt(r.balAtSnap)}` : "หมดก่อนเกษียณ ✓"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    {style === "cards" ? <DebtReportCards s={s} c={c} /> : <DebtReport s={s} c={c} />}
    </>
  );
}
