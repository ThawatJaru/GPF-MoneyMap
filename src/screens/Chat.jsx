import { useEffect } from "react";
import { MASCOT } from "../lib/constants.js";
import { QUICK_CHIPS } from "../lib/chatbot.js";
import { PageHead } from "../components/ui.jsx";
import { Messages, Chips, Composer } from "../components/ChatParts.jsx";
import { AVATAR } from "../lib/constants.js";

export default function Chat({ s, c, update, ask }) {
  // ทักทายครั้งแรกที่เข้าหน้าแชท (ถ้ายังไม่เคยคุยกันเลย)
  useEffect(() => {
    if (s.chat.length === 0) {
      update({
        chat: [{ from: "bot", text: `สวัสดีครับคุณ${c.p.short} 👋 ผม "น้องอุ่นใจ" ผู้ช่วยวางแผนการเงินจาก กบข.\nถามได้ทุกเรื่องเงินเดือน หนี้ และการเกษียณ หรือให้ผมช่วยตั้งเป้าหมายและติดตามให้ก็ได้ครับ` }],
        chips: QUICK_CHIPS,
      });
    }
  }, []);

  return (
    <div className="fade">
      <PageHead title="ปรึกษาน้องอุ่นใจ" sub="ถามข้อสงสัย ขอคำอธิบาย และตั้งเป้าหมายให้ระบบติดตาม" />
      <div className="chat-wrap">
        <aside className="card chat-side">
          <img src={MASCOT} alt="น้องอุ่นใจ" />
          <h3 style={{ margin: "14px 0 4px" }}>น้องอุ่นใจ</h3>
          <p className="small muted" style={{ margin: 0 }}>ผู้ช่วยวางแผนการเงินของสมาชิก กบข.</p>
          {s.goals.length > 0 && (
            <div style={{ textAlign: "left", marginTop: 16 }}>
              <b className="small">🎯 เป้าหมายที่ติดตาม</b>
              {s.goals.map((g) => <div key={g.id} className="small muted" style={{ marginTop: 6 }}>• {g.title}</div>)}
            </div>
          )}
        </aside>

        <div className="chat-box">
          <div className="chat-box-head">
            <img src={AVATAR} alt="" />
            <div>
              <b>น้องอุ่นใจ</b>
              <div className="small green">● ออนไลน์</div>
            </div>
          </div>
          <Messages chat={s.chat} typing={s.typing} />
          <Chips chips={s.chips} onPick={(q) => ask(q, "chat")} />
          <Composer onSend={(t) => ask(t, "chat")} />
        </div>
      </div>
    </div>
  );
}
