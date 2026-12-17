import { useState } from "react";
import { MASCOT } from "../lib/constants.js";

const MONTHS = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
const THIS_YEAR_BE = new Date().getFullYear() + 543;
const YEARS = Array.from({ length: 50 }, (_, i) => THIS_YEAR_BE - 18 - i); // อายุ 18–67 ปี

// บัญชีทดลองสำหรับการสาธิต (กดแล้วกรอกให้อัตโนมัติ)
const DEMO = {
  senior: { id: "3100500123456", d: "12", m: "5", y: String(THIS_YEAR_BE - 55) },
  junior: { id: "1103700654321", d: "3", m: "9", y: String(THIS_YEAR_BE - 25) },
};

/** จัดรูปแบบเลขบัตรประชาชน X-XXXX-XXXXX-XX-X */
function formatId(raw) {
  const d = raw.replace(/\D/g, "").slice(0, 13);
  const parts = [d.slice(0, 1), d.slice(1, 5), d.slice(5, 10), d.slice(10, 12), d.slice(12, 13)];
  return parts.filter(Boolean).join("-");
}

export default function Login({ onLogin }) {
  const [id, setId] = useState("");
  const [d, setD] = useState("");
  const [m, setM] = useState("");
  const [y, setY] = useState("");
  const [touched, setTouched] = useState(false);
  const [toast, setToast] = useState("");

  const digits = id.replace(/\D/g, "");
  const idOk = digits.length === 13;
  const dobOk = d && m && y;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!idOk || !dobOk) return;
    // เดโม: อายุ 40 ปีขึ้นไปใช้ข้อมูลผู้ใกล้เกษียณ, ต่ำกว่านั้นใช้ข้อมูลผู้บรรจุใหม่
    const age = THIS_YEAR_BE - Number(y);
    onLogin(age >= 40 ? "senior" : "junior");
  };

  const fillDemo = (key) => {
    const x = DEMO[key];
    setId(formatId(x.id)); setD(x.d); setM(x.m); setY(x.y);
  };

  return (
    <div className="auth">
      <section className="auth-brand">
        <div className="logo"><span className="mark">GPF</span>MoneyMap</div>
        <p style={{ marginTop: 10 }}>แผนที่การเงินของข้าราชการ ตั้งแต่วันบรรจุถึงวันเกษียณ</p>
        <img className="auth-mascot" src={MASCOT} alt="น้องอุ่นใจ" />
        <h2>เห็นภาพการเงินของคุณครบในที่เดียว</h2>
        <ul className="auth-points">
          <li>สรุปเงินเดือน รายการหัก และภาระหนี้</li>
          <li>วางแผนปิดหนี้ และดูเงินเหลือใช้จริง</li>
          <li>จำลองเงิน กบข. และบำเหน็จบำนาญเมื่อเกษียณ</li>
          <li>ปรึกษาน้องอุ่นใจได้ตลอด 24 ชั่วโมง</li>
        </ul>
      </section>

      <section className="auth-form">
        <form className="auth-card fade" onSubmit={submit} noValidate>
          <h1>เข้าสู่ระบบ</h1>
          <p>สำหรับสมาชิก กบข. และข้าราชการ</p>

          <div className={`field ${touched && !idOk ? "invalid" : ""}`}>
            <label htmlFor="cid">หมายเลขบัตรประชาชน</label>
            <input id="cid" inputMode="numeric" autoComplete="off" placeholder="X-XXXX-XXXXX-XX-X"
              value={id} onChange={(e) => setId(formatId(e.target.value))} />
            {touched && !idOk && <div className="err">กรุณากรอกเลขบัตรประชาชนให้ครบ 13 หลัก</div>}
          </div>

          <div className={`field ${touched && !dobOk ? "invalid" : ""}`}>
            <label>วันเดือนปีเกิด</label>
            <div className="dob">
              <select aria-label="วันเกิด" value={d} onChange={(e) => setD(e.target.value)}>
                <option value="">วัน</option>
                {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
              <select aria-label="เดือนเกิด" value={m} onChange={(e) => setM(e.target.value)}>
                <option value="">เดือน</option>
                {MONTHS.map((name, i) => <option key={i} value={i + 1}>{name}</option>)}
              </select>
              <select aria-label="ปีเกิด (พ.ศ.)" value={y} onChange={(e) => setY(e.target.value)}>
                <option value="">ปี พ.ศ.</option>
                {YEARS.map((yy) => <option key={yy} value={yy}>{yy}</option>)}
              </select>
            </div>
            {touched && !dobOk && <div className="err">กรุณาเลือกวัน เดือน และปีเกิด</div>}
          </div>

          <button className="btn" type="submit">ดำเนินการต่อ</button>

          <div className="divider">หรือ</div>

          <button className="btn outline" type="button" onClick={() => onLogin("senior")}>
            <span className="thaid">ThaID</span> เข้าสู่ระบบด้วย ThaID
          </button>

          <p style={{ textAlign: "center", marginTop: 22 }}>
            ยังไม่มีบัญชี?{" "}
            <button type="button" className="link-btn" onClick={() => showToast("ต้นแบบสาธิต: หน้าลงทะเบียนใหม่ยังไม่เปิดใช้งาน")}>
              ลงทะเบียนใหม่
            </button>
          </p>

          <div className="demo-fill">
            🧪 <b>บัญชีทดลอง</b> (ข้อมูลจำลอง) กดเพื่อกรอกอัตโนมัติ
            <div>
              <button type="button" onClick={() => fillDemo("senior")}>ข้าราชการใกล้เกษียณ (55 ปี)</button>
              <button type="button" onClick={() => fillDemo("junior")}>ข้าราชการบรรจุใหม่ (25 ปี)</button>
            </div>
          </div>
        </form>
      </section>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
