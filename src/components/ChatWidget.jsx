import { useEffect, useState } from "react";
import { AVATAR } from "../lib/constants.js";
import { PAGE_TOPICS, pageChips } from "../lib/pageQuestions.js";
import { Messages, Chips, Composer } from "./ChatParts.jsx";

export default function ChatWidget({ s, c, update, ask, go }) {
  const [open, setOpen] = useState(false);
  const screen = s.screen;
  const topic = PAGE_TOPICS[screen];

  // เปิดกล่องครั้งแรกบนหน้านี้ → น้องทักทายตามหน้า และแสดงคำถามของหน้านั้น
  useEffect(() => {
    if (!open || !topic || s.widgetCtx === screen) return;
    update((prev) => prev.widgetCtx === screen ? {} : ({
      widgetCtx: screen,
      widgetChips: pageChips(screen, c),
      chat: [...prev.chat, { from: "bot", text: topic.greet(c) }],
    }));
  }, [open, screen]);

  if (screen === "chat") return null;

  return (
    <>
      {open && (
        <div className="cw-panel fade" role="dialog" aria-label="แชทกับน้องอุ่นใจ">
          <div className="cw-head">
            <img src={AVATAR} alt="" />
            <div style={{ flex: 1 }}>
              <b>น้องอุ่นใจ</b>
              <div className="small" style={{ opacity: 0.85 }}>กำลังช่วยเรื่อง: {topic ? topic.title : "ทั่วไป"}</div>
            </div>
            <button className="cw-btn" onClick={() => { setOpen(false); go("chat"); }} title="เปิดแบบเต็มหน้า">⤢</button>
            <button className="cw-btn" onClick={() => setOpen(false)} aria-label="ปิด">✕</button>
          </div>
          <Messages chat={s.chat} typing={s.typing} className="chat cw-body" />
          <Chips chips={s.widgetChips || pageChips(screen, c) || []} onPick={(q) => ask(q, screen)} />
          <Composer onSend={(t) => ask(t, screen)} />
        </div>
      )}
      <button className={`cw-fab ${open ? "is-open" : ""}`} onClick={() => setOpen(!open)} aria-label="คุยกับน้องอุ่นใจ">
        {open ? <span className="cw-x">✕</span> : <img src={AVATAR} alt="" />}
        {!open && <span className="cw-tip">ถามน้องอุ่นใจ</span>}
      </button>
    </>
  );
}
