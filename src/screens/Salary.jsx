import { fmt, baht } from "../lib/calc.js";
import { PageHead, MascotTip, Row, Bar } from "../components/ui.jsx";
import { Donut } from "../components/charts.jsx";

export default function Salary({ s, c, go }) {
  const { p, sal } = c;
  const status = sal.netPct >= 40 ? ["ok", "ปลอดภัย"] : sal.netPct >= 30 ? ["warn", "ใกล้เกณฑ์"] : ["bad", "ต่ำกว่าเกณฑ์"];
  const debtPct = Math.round((sal.debtPay / sal.gross) * 100);
  const parts = [
    { label: "รายการหัก", value: sal.deduct, color: "#7aa7ff" },
    { label: "ผ่อนหนี้", value: sal.debtPay, color: "#d93636" },
    { label: "เงินสุทธิ", value: sal.net, color: "#12a150" },
  ];

  return (
    <div className="fade">
      <PageHead title={`สวัสดีครับ คุณ${p.short}`} sub={`${p.position} · ${p.agency}`} />

      <div className="hero">
        <div className="hero-main">
          <div className="muted small">เงินสุทธิเข้าบัญชีเดือนนี้</div>
          <div className="big-num">{baht(sal.net)}</div>
          <span className={`badge ${status[0]}`} style={{ marginTop: 6 }}>
            คงเหลือ {Math.round(sal.netPct)}% ของรายได้ · {status[1]}
          </span>
        </div>
        <div className="hero-side">
          <div className="hero-kpi"><div className="muted">รายได้รวม</div><b>{fmt(sal.gross)}</b></div>
          <div className="hero-kpi"><div className="muted">รายการหัก</div><b>{fmt(sal.deduct)}</b></div>
          <div className="hero-kpi"><div className="muted">ผ่อนหนี้</div><b>{fmt(sal.debtPay)}</b></div>
        </div>
      </div>

      <div className="cols">
        <div>
          <div className="card">
            <h3>เงินเดือนไปไหนบ้าง</h3>
            <div className="donut-wrap">
              <Donut parts={parts} />
              <ul className="legend">
                {parts.map((x) => (
                  <li key={x.label}><i style={{ background: x.color }} />{x.label}<b>{fmt(x.value)}</b></li>
                ))}
              </ul>
            </div>
            <div style={{ marginTop: 16 }}>
              <Bar pct={sal.netPct} color={sal.netPct >= 30 ? "var(--green)" : "var(--red)"} />
            </div>
            <div className="small muted" style={{ marginTop: 6 }}>เกณฑ์: เงินเดือนคงเหลือหลังหักต้องไม่น้อยกว่า 30%</div>
          </div>

          {s.goals.length > 0 && (
            <div className="card">
              <h3>🎯 เป้าหมายที่น้องอุ่นใจติดตาม</h3>
              {s.goals.map((g) => (
                <div className="goal" key={g.id}>
                  <div className="gh"><b>{g.title}</b><span className="small muted">{g.progress}%</span></div>
                  <Bar pct={g.progress} />
                  <div className="small muted" style={{ marginTop: 4 }}>{g.target}</div>
                </div>
              ))}
            </div>
          )}

          <MascotTip go={go}>
            เดือนนี้ค่าผ่อนหนี้คิดเป็น {debtPct}% ของรายได้ คลิกเพื่อคุยกับน้องเรื่องวางแผนปิดหนี้ได้นะครับ
          </MascotTip>
        </div>

        <div>
          <div className="card">
            <h3>💰 รายได้ <span className="green" style={{ float: "right" }}>{baht(sal.gross)}</span></h3>
            {p.income.map((i) => <Row key={i.name} label={i.name} value={fmt(i.amount)} />)}
          </div>
          <div className="card">
            <h3>🧾 รายการหัก <span className="orange" style={{ float: "right" }}>-{baht(sal.deduct)}</span></h3>
            {p.deductions.map((i) => <Row key={i.name} label={i.name} value={fmt(i.amount)} />)}
          </div>
          <div className="card">
            <h3>📉 ผ่อนชำระหนี้ <span className="red" style={{ float: "right" }}>-{baht(sal.debtPay)}</span></h3>
            {p.debts.map((d) => <Row key={d.id} label={`${d.icon} ${d.name}`} value={fmt(d.payment)} />)}
            <button className="link-btn" style={{ marginTop: 10 }} onClick={() => go("debt")}>ดูรายละเอียดหนี้ →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
