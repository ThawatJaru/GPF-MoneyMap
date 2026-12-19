import { useEffect, useRef, useState } from "react";
import { AVATAR } from "../lib/constants.js";

/** รายการข้อความแชท (ใช้ทั้งหน้าน้องอุ่นใจ และกล่องแชทมุมขวาล่าง) */
export function Messages({ chat, typing, className = "chat" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [chat, typing]);

  return (
    <section className={className} ref={ref}>
      {chat.map((m, i) => (
        <div key={i} className={`msg ${m.from === "me" ? "me" : ""}`}>
          {m.from === "bot" && <img src={AVATAR} alt="" />}
          <div className="bubble">
            {m.text}
            {m.goal && (
              <div className="goal-card">
                🎯 <b>{m.goal.title}</b><br />
                <span className="small muted">{m.goal.target} · เริ่มติดตามแล้ว</span>
              </div>
            )}
          </div>
        </div>
      ))}
      {typing && (
        <div className="msg">
          <img src={AVATAR} alt="" />
          <div className="bubble typing"><span /><span /><span /></div>
        </div>
      )}
    </section>
  );
}

export function Chips({ chips, onPick }) {
  return (
    <div className="chips">
      {chips.map((ch) => <button key={ch} onClick={() => onPick(ch)}>{ch}</button>)}
    </div>
  );
}

export function Composer({ onSend }) {
  const [input, setInput] = useState("");
  return (
    <form className="composer" onSubmit={(e) => { e.preventDefault(); onSend(input); setInput(""); }}>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="พิมพ์คำถามถึงน้องอุ่นใจ..." autoComplete="off" />
      <button aria-label="ส่ง">➤</button>
    </form>
  );
}
