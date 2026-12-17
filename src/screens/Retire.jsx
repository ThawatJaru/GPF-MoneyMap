import { fmt, baht } from "../lib/calc.js";
import { PageHead, Row, Slider, Stat } from "../components/ui.jsx";
import { LineChart } from "../components/charts.jsx";

export default function Retire({ s, c, update }) {
  const { p, ret, retP, retL } = c;
  const pension = s.choice === "pension";
  const rs = ret.replace >= 70 ? ["ok", "เพียงพอ"] : ret.replace >= 50 ? ["warn", "ควรเตรียมเพิ่ม"] : ["bad", "ไม่เพียงพอ"];

  return (
    <div className="fade">
      <PageHead title="จำลองการเกษียณ" sub="เงิน กบข. เงินบำนาญ/บำเหน็จ ภาระหนี้ และรายได้สุทธิที่คาดการณ์" />

      <div className="seg">
        <button className={pension ? "on" : ""} onClick={() => update({ choice: "pension" })}>รับบำนาญ (รายเดือน)</button>
        <button className={!pension ? "on" : ""} onClick={() => update({ choice: "lump" })}>รับบำเหน็จ (ก้อนเดียว)</button>
      </div>

      <div className="hero">
        <div className="hero-main">
          <div className="muted small">รายได้สุทธิหลังเกษียณ (ประมาณการ)</div>
          <div className="big-num">{baht(ret.netMonthly)}<span style={{ fontSize: "1rem", fontWeight: 600 }}>/เดือน</span></div>
          <span className={`badge ${rs[0]}`}>{Math.round(ret.replace)}% ของเงินเดือนสุดท้าย · {rs[1]}</span>
          <div className="muted small" style={{ marginTop: 8 }}>
            {pension ? "= บำนาญ + เงิน กบข. ทยอยใช้ 20 ปี − ค่าผ่อนหนี้ที่ยังเหลือ" : "= (บำเหน็จ + เงิน กบข. − หนี้คงเหลือ) ÷ 240 เดือน"}
          </div>
        </div>
        <div className="hero-side">
          <div className="hero-kpi"><div className="muted">เงิน กบข.</div><b>{fmt(ret.gpf)}</b></div>
          <div className="hero-kpi"><div className="muted">{pension ? "บำนาญ/เดือน" : "บำเหน็จ"}</div><b>{fmt(pension ? ret.pension : ret.lump)}</b></div>
          <div className="hero-kpi"><div className="muted">หนี้คงเหลือ</div><b>{fmt(ret.debtLeft)}</b></div>
        </div>
      </div>

      <div className="cols">
        <div>
          <div className="card">
            <h3>สรุปเมื่อเกษียณ อายุ {s.retAge} ปี (อายุราชการ {ret.years} ปี)</h3>
            <Row label={`🛡️ เงิน กบข. (สะสม+สมทบ${pension ? "+ชดเชย" : ""}+ผลตอบแทน)`} value={fmt(ret.gpf)} className="blue" />
            {pension
              ? <Row label="🌅 เงินบำนาญรายเดือน" value={fmt(ret.pension)} className="green" />
              : <Row label="💵 เงินบำเหน็จ (ก้อนเดียว)" value={fmt(ret.lump)} className="green" />}
            <Row label="📉 หนี้คงเหลือ" value={fmt(ret.debtLeft)} className="red" />
            {pension && ret.debtPay > 0 && <Row label="ค่าผ่อนหนี้ต่อเดือนหลังเกษียณ" value={`-${fmt(ret.debtPay)}`} className="red" />}
            <div className="row"><span className="small muted">เงินเดือนเฉลี่ย 60 เดือนสุดท้าย</span><span className="small">{fmt(ret.avg60)}</span></div>
            <div className="row"><span className="small muted">เงินเดือนเดือนสุดท้าย</span><span className="small">{fmt(ret.lastSalary)}</span></div>
          </div>
          <div className="card">
            <h3>เปรียบเทียบทางเลือก</h3>
            <div className="grid2">
              <Stat lbl="บำนาญ" val={fmt(retP.netMonthly)} sub="บาท/เดือน (ตลอดชีวิต)" />
              <Stat lbl="บำเหน็จ" val={fmt(retL.netMonthly)} sub="บาท/เดือน (ถ้าแบ่งใช้ 20 ปี)" />
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <h3>ยอดเงิน กบข. ที่คาดว่าจะเติบโต</h3>
            <LineChart series={ret.series} />
          </div>
          <div className="card">
            <h3>ปรับสมมติฐาน</h3>
            <Slider label="อายุเกษียณ" display={`${s.retAge} ปี`} min={Math.max(55, p.age + 1)} max={65} step={1}
              value={s.retAge} onChange={(e) => update({ retAge: +e.target.value })} />
            <Slider label="เงินเดือนขึ้นเฉลี่ย/ปี" display={`${s.growth}%`} min={0} max={6} step={0.5}
              value={s.growth} onChange={(e) => update({ growth: +e.target.value })} />
            <Slider label="ผลตอบแทน กบข./ปี" display={`${s.ret}%`} min={1} max={7} step={0.5}
              value={s.ret} onChange={(e) => update({ ret: +e.target.value })} />
          </div>
        </div>
      </div>

      <div className="alert info" style={{ marginTop: 18 }}>
        <span className="ico">ℹ️</span>
        <div className="small">
          การเลือกรับบำเหน็จหรือบำนาญ <b>ไม่สามารถทำในแอป กบข.</b> ต้องยื่นผ่านหน่วยงานต้นสังกัดไปยังกรมบัญชีกลาง · ตัวเลขเป็นการประมาณการเพื่อการสาธิต
        </div>
      </div>
    </div>
  );
}
