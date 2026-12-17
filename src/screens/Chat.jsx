import { useEffect, useRef, useState } from "react";
import { botReply, FALLBACK, QUICK_CHIPS } from "../lib/chatbot.js";
import { AVATAR, STEPS } from "../lib/constants.js";
import { StepDots, TabBar } from "../components/ui.jsx";

export default function Chat({ s, c, update, go, toggleBig }) {
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef(null);
  const ctxRef = useRef(c);
  ctxRef.current = c;

  // ทักทายครั้งแรกที่เข้าหน้าแชท
  useEffect(() => {
    if (s.chat.length === 0) {
      update({
        chat: [{ from: "bot", text: `สวัสดีครับคุณ${c.p.short} 👋 ผม "น้องอุ่นใจ" ผู้ช่วยวางแผนการเงินจาก กบข.\nถามได้ทุกเรื่องเงินเดือน หนี้ และการเกษียณ หรือให้ผมช่วยตั้งเป้าหมายและติดตามให้ก็ได้ครับ` }],
        chips: QUICK_CHIPS,
      });
    }
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [s.chat, typing]);

  const send = (raw) => {
    const text = raw.trim();
    if (!text || typing) return;
    setInput("");
    update((prev) => ({ chat: [...prev.chat, { from: "me", text }] }));
    setTyping(true);
    // ในระบบจริง: เปลี่ยนตรงนี้เป็นการเรียก AI API
    setTimeout(() => {
      const r = botReply(text, ctxRef.current) || FALLBACK;
      setTyping(false);
      update((prev) => ({
        chat: [...prev.chat, { from: "bot", text: r.text, goal: r.goal }],
        goals: r.goal && !prev.goals.some((g) => g.id === r.goal.id) ? [...prev.goals, r.goal] : prev.goals,
        chips: r.chips || QUICK_CHIPS,
      }));
    }, 700);
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-row">
          <img src={AVATAR} alt="" style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #fff" }} />
          <h2>
            น้องอุ่นใจ
            <div className="small" style={{ fontWeight: 400, opacity: 0.85 }}>● ออนไลน์ · ผู้ช่วยการเงิน กบข.</div>
          </h2>
          <button className="icon-btn" onClick={toggleBig} aria-label="ขยายตัวอักษร">ก+</button>
        </div>
        <StepDots n={6} go={go} />
        <div className="step-label">ขั้นตอน 6/6 · {STEPS[5].title}</div>
      </header>

      <section className="chat" ref={listRef}>
        {s.chat.map((m, i) => (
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

      <div className="chips">
        {s.chips.map((ch) => <button key={ch} onClick={() => send(ch)}>{ch}</button>)}
      </div>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="พิมพ์คำถามถึงน้องอุ่นใจ..." autoComplete="off" />
        <button aria-label="ส่ง">➤</button>
      </form>
      <TabBar screen="chat" go={go} />
    </>
  );
}
