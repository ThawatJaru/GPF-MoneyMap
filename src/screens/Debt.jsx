import { fmt, baht, sum, monthsText } from "../lib/calc.js";
import { Topbar, TabBar, NextBar, Bar } from "../components/ui.jsx";

export default function Debt({ s, c, go, toggleBig }) {
  const { p, sal, base, monthsToRet } = c;
  const total = sum(p.debts, "balance");
  const left = base.remainingAtSnap;
  const maxBal = Math.max(...p.debts.map((d) => d.balance));
  const sorted = [...p.debts].sort((a, b) => b.rate - a.rate);

  return (
    <>
      <Topbar title="ภาระหนี้ของฉัน" screen="debt" go={go} toggleBig={toggleBig} />
      <section className="content fade">
        <div className="grid2" style={{ marginBottom: 14 }}>
          <div className="card" style={{ margin: 0 }}>
            <div className="small muted">ยอดหนี้ทั้งหมด</div>
            <div className="mid-num red">{fmt(total)}</div>
            <div className="small muted">บาท</div>
          </div>
          <div className="card" style={{ margin: 0 }}>
            <div className="small muted">ผ่อนต่อเดือน</div>
            <div className="mid-num">{fmt(sal.debtPay)}</div>
            <div className="small muted">บาท ({Math.round((sal.debtPay / sal.gross) * 100)}% ของรายได้)</div>
          </div>
        </div>

        <div className={`alert ${left > 0 ? "bad" : "ok"}`}>
          <span className="ico">{left > 0 ? "⚠️" : "✅"}</span>
          {left > 0 ? (
            <div>
              <b>คาดว่าจะมีหนี้เหลือเมื่อเกษียณ (อายุ {s.retAge} ปี)</b>
              <div className="mid-num red">{baht(left)}</div>
              <span className="small">และยังต้องผ่อนต่อเดือนละ {baht(base.paymentAtSnap)} หลังเกษียณ</span>
            </div>
          ) : (
            <div>
              <b>หนี้ทั้งหมดจะหมดก่อนเกษียณ</b>
              <div className="small">ปิดหนี้ครบใน {monthsText(base.payoffMonth)} (อีก {Math.round(monthsToRet / 12)} ปีจะเกษียณ)</div>
            </div>
          )}
        </div>

        <div className="card">
          <h3>รายการหนี้ (เรียงตามดอกเบี้ย)</h3>
          {sorted.map((d) => {
            const r = base.perDebt.find((x) => x.id === d.id);
            const bad = r.balAtSnap > 0;
            return (
              <div className="debt" key={d.id}>
                <div className="debt-head">
                  <span className="di">{d.icon}</span>
                  <span className="dn">{d.name}</span>
                  <span className={`badge ${d.rate >= 10 ? "bad" : d.rate >= 5 ? "warn" : "info"}`}>{d.rate}%</span>
                </div>
                <Bar pct={(d.balance / maxBal) * 100} color={bad ? "var(--red)" : "var(--blue)"} />
                <div className="meta">
                  <span>คงเหลือ <b style={{ color: "var(--text)" }}>{fmt(d.balance)}</b></span>
                  <span>ผ่อน {fmt(d.payment)}/ด.</span>
                </div>
                <div className="meta">
                  <span>ปิดได้ใน {monthsText(r.paidMonth)}</span>
                  <span className={bad ? "red" : "green"}>{bad ? `เหลือตอนเกษียณ ${fmt(r.balAtSnap)}` : "หมดก่อนเกษียณ ✓"}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h3>ดอกเบี้ยที่ต้องจ่ายทั้งหมด (ถ้าผ่อนตามปกติ)</h3>
          <div className="mid-num orange">{baht(base.totalInterest)}</div>
          <div className="small muted">ไปลองลดได้ในขั้นตอนถัดไป "วางแผนกระแสเงินสด"</div>
        </div>
      </section>
      <NextBar label="ถัดไป: วางแผนกระแสเงินสด →" onClick={() => go("plan")} />
      <TabBar screen="debt" go={go} />
    </>
  );
}
