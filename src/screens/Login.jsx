import { useEffect, useState } from "react";
import { PERSONAS } from "../data.js";
import { MASCOT } from "../lib/constants.js";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "ย้อน", "0", "ลบ"];

export default function Login({ s, go, setPersona }) {
  const [phase, setPhase] = useState("start"); // start | pin
  const [pin, setPin] = useState("");
  const p = PERSONAS[s.personaKey];

  useEffect(() => {
    if (pin.length === 6) {
      const t = setTimeout(() => go("consent"), 300);
      return () => clearTimeout(t);
    }
  }, [pin]);

  const press = (k) => {
    if (k === "ลบ") setPin(pin.slice(0, -1));
    else if (k === "ย้อน") { setPhase("start"); setPin(""); }
    else if (pin.length < 6) setPin(pin + k);
  };

  if (phase === "pin") {
    return (
      <div className="login fade">
        <div className="login-top">
          <div className="logo"><span className="mark">GPF</span>MoneyMap</div>
          <p style={{ margin: "18px 0 0" }}>สวัสดีครับ <b>{p.name}</b></p>
        </div>
        <div className="login-sheet">
          <h3 style={{ margin: 0, textAlign: "center" }}>กรอกรหัส PIN 6 หลัก</h3>
          <p className="muted small" style={{ textAlign: "center", margin: "4px 0 0" }}>(เดโม: กดตัวเลขใดก็ได้ 6 ตัว)</p>
          <div className="pin-dots">
            {Array.from({ length: 6 }, (_, i) => <span key={i} className={i < pin.length ? "on" : ""} />)}
          </div>
          <div className="keypad">
            {KEYS.map((k) => (
              <button key={k} className={isNaN(k) ? "ghost" : ""} onClick={() => press(k)}>{k}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login fade">
      <div className="login-top">
        <div className="logo"><span className="mark">GPF</span>MoneyMap</div>
        <p style={{ margin: "6px 0 0", opacity: 0.9 }}>แผนที่การเงินของข้าราชการ ตั้งแต่วันบรรจุถึงวันเกษียณ</p>
        <img className="login-mascot" src={MASCOT} alt="น้องอุ่นใจ" />
      </div>
      <div className="login-sheet">
        <b>เลือกผู้ใช้สำหรับการสาธิต</b>
        <div className="persona">
          {Object.values(PERSONAS).map((x) => (
            <button key={x.key} className={s.personaKey === x.key ? "on" : ""} onClick={() => setPersona(x.key)}>
              <span className="badge info">{x.label}</span>
              <b>{x.short}</b>
              <span className="small muted">อายุ {x.age} ปี</span>
            </button>
          ))}
        </div>
        <button className="btn" onClick={() => setPhase("pin")}>🔐 เข้าสู่ระบบด้วยแอปยืนยันตัวตนภาครัฐ</button>
        <button className="btn secondary" onClick={() => setPhase("pin")}>เข้าสู่ระบบด้วยเลขบัตรประชาชน</button>
        <p className="small muted" style={{ textAlign: "center", margin: "14px 0 0" }}>ต้นแบบเพื่อการสาธิต · ข้อมูลทั้งหมดเป็นข้อมูลจำลอง</p>
      </div>
    </div>
  );
}
