import { fmt, sum, monthsText } from "../lib/calc.js";

/**
 * รายงานสรุปภาระหนี้ สำหรับพิมพ์ / บันทึกเป็น PDF
 * ซ่อนไว้บนหน้าจอ และแสดงเฉพาะตอนสั่งพิมพ์ (ดู @media print ใน styles.css)
 */
export default function DebtReport({ s, c }) {
  const { p, sal, base, plan, monthsToRet } = c;
  const total = sum(p.debts, "balance");
  const sorted = [...p.debts].sort((a, b) => b.rate - a.rate);
  const today = new Date().toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
  const hasPlan = s.extraPay > 0;
  const minNet = sal.gross * 0.3;

  return (
    <article className="print-only report">
      <header className="report-head">
        <div>
          <div className="report-logo"><span className="mark">GPF</span> MoneyMap</div>
          <h1>รายงานสรุปภาระหนี้</h1>
        </div>
        <div className="report-meta">
          <div>วันที่ออกรายงาน: {today}</div>
          <div>ข้อมูล ณ รอบเงินเดือนล่าสุด</div>
        </div>
      </header>

      <section>
        <h2>ข้อมูลสมาชิก</h2>
        <table className="report-kv">
          <tbody>
            <tr><th>ชื่อ-นามสกุล</th><td>{p.name}</td><th>อายุ</th><td>{p.age} ปี</td></tr>
            <tr><th>ตำแหน่ง</th><td>{p.position}</td><th>อายุเกษียณ</th><td>{s.retAge} ปี (อีก {Math.round(monthsToRet / 12)} ปี)</td></tr>
            <tr><th>หน่วยงาน</th><td colSpan={3}>{p.agency}</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>สรุปภาพรวม</h2>
        <table className="report-kv">
          <tbody>
            <tr><th>รายได้รวมต่อเดือน</th><td className="num">{fmt(sal.gross)} บาท</td><th>ยอดหนี้คงเหลือรวม</th><td className="num">{fmt(total)} บาท</td></tr>
            <tr><th>ค่าผ่อนหนี้ต่อเดือน</th><td className="num">{fmt(sal.debtPay)} บาท ({Math.round((sal.debtPay / sal.gross) * 100)}%)</td><th>ดอกเบี้ยรวมที่ต้องจ่าย*</th><td className="num">{fmt(base.totalInterest)} บาท</td></tr>
            <tr><th>เงินเดือนคงเหลือสุทธิ</th><td className="num">{fmt(sal.net)} บาท ({Math.round(sal.netPct)}%)</td><th>เกณฑ์คงเหลือขั้นต่ำ 30%</th><td className="num">{fmt(minNet)} บาท · {sal.net >= minNet ? "ผ่านเกณฑ์" : "ไม่ผ่านเกณฑ์"}</td></tr>
            <tr><th>ปิดหนี้ครบภายใน*</th><td className="num">{monthsText(base.payoffMonth)}</td><th>หนี้คงเหลือเมื่อเกษียณ*</th><td className="num">{fmt(base.remainingAtSnap)} บาท</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>รายละเอียดหนี้แต่ละรายการ (เรียงตามอัตราดอกเบี้ย)</h2>
        <table className="report-table">
          <thead>
            <tr>
              <th>#</th><th>รายการหนี้</th><th>ช่องทางชำระ</th>
              <th className="num">ยอดคงเหลือ (บาท)</th><th className="num">ดอกเบี้ย/ปี</th><th className="num">ผ่อน/เดือน (บาท)</th>
              <th>ปิดได้ใน*</th><th className="num">คงเหลือเมื่อเกษียณ (บาท)</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((d, i) => {
              const r = base.perDebt.find((x) => x.id === d.id);
              return (
                <tr key={d.id}>
                  <td>{i + 1}</td><td>{d.name}</td><td>{d.via || "-"}</td>
                  <td className="num">{fmt(d.balance)}</td><td className="num">{d.rate}%</td><td className="num">{fmt(d.payment)}</td>
                  <td>{monthsText(r.paidMonth)}</td><td className="num">{r.balAtSnap > 0 ? fmt(r.balAtSnap) : "-"}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>รวม</td><td className="num">{fmt(total)}</td><td></td><td className="num">{fmt(sal.debtPay)}</td>
              <td>{monthsText(base.payoffMonth)}</td><td className="num">{fmt(base.remainingAtSnap)}</td>
            </tr>
          </tfoot>
        </table>
      </section>

      {hasPlan && (
        <section>
          <h2>แผนปิดหนี้ที่วางไว้ (โปะเพิ่มเดือนละ {fmt(s.extraPay)} บาท)</h2>
          <table className="report-table">
            <thead><tr><th></th><th className="num">ผ่อนตามปกติ</th><th className="num">ตามแผน</th><th className="num">ส่วนต่าง</th></tr></thead>
            <tbody>
              <tr><td>ปิดหนี้ครบภายใน</td><td className="num">{monthsText(base.payoffMonth)}</td><td className="num">{monthsText(plan.payoffMonth)}</td><td className="num">เร็วขึ้น {monthsText(Math.max(0, base.payoffMonth - plan.payoffMonth))}</td></tr>
              <tr><td>ดอกเบี้ยรวม (บาท)</td><td className="num">{fmt(base.totalInterest)}</td><td className="num">{fmt(plan.totalInterest)}</td><td className="num">ประหยัด {fmt(base.totalInterest - plan.totalInterest)}</td></tr>
              <tr><td>หนี้คงเหลือเมื่อเกษียณ (บาท)</td><td className="num">{fmt(base.remainingAtSnap)}</td><td className="num">{fmt(plan.remainingAtSnap)}</td><td className="num">ลดลง {fmt(base.remainingAtSnap - plan.remainingAtSnap)}</td></tr>
            </tbody>
          </table>
          <p className="report-note">แผนนี้โปะหนี้ที่ดอกเบี้ยสูงก่อน และนำค่างวดของหนี้ที่ปิดแล้วไปโปะหนี้ก้อนถัดไป</p>
        </section>
      )}

      <footer className="report-foot">
        <p>* ประมาณการจากการผ่อนชำระตามค่างวดปัจจุบัน คิดดอกเบี้ยแบบลดต้นลดดอกรายเดือน ตัวเลขจริงอาจแตกต่างตามเงื่อนไขของผู้ให้กู้แต่ละราย</p>
        <p>เอกสารนี้จัดทำโดยระบบ GPF MoneyMap (ต้นแบบเพื่อการสาธิต) ใช้ข้อมูลจำลอง ไม่ใช่เอกสารรับรองทางการเงิน</p>
      </footer>
    </article>
  );
}
