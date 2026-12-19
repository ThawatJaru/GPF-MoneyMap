/* คำถามเฉพาะของแต่ละหน้า สำหรับปุ่มน้องอุ่นใจมุมขวาล่าง
   - แต่ละหน้ามี title, greet (คำทักทายตอนเปิด) และ qs (รายการคำถาม + ฟังก์ชันสร้างคำตอบจากตัวเลขจริงของผู้ใช้)
   - ถ้า a เป็น null แปลว่าให้ใช้คำตอบทั่วไปจาก chatbot.js แทน
   - เพิ่ม/แก้คำถามได้ที่ไฟล์นี้ไฟล์เดียว */

   import { fmt, baht, sum, monthsText, simulateDebts } from "./calc.js";

   const pct = (part, whole) => Math.round((part / whole) * 100);
   
   export const PAGE_TOPICS = {
     salary: {
       title: "ภาพรวมเงินเดือน",
       greet: (c) => `คุณ${c.p.short}กำลังดูหน้า "ภาพรวมเงินเดือน" อยู่ อยากให้น้องอธิบายเรื่องไหน กดเลือกได้เลยครับ 👇`,
       qs: () => [
         {
           q: "สรุปภาพรวมเดือนนี้ให้หน่อย",
           a: ({ p, sal }) =>
             `เดือนนี้คุณ${p.short}มีรายได้รวม ${baht(sal.gross)}\n` +
             `• ถูกหักรายการต่าง ๆ ${baht(sal.deduct)}\n` +
             `• ผ่อนหนี้ ${baht(sal.debtPay)}\n` +
             `• เหลือเข้าบัญชีจริง ${baht(sal.net)} (${Math.round(sal.netPct)}% ของรายได้)\n\n` +
             (sal.netPct >= 30 ? "ผ่านเกณฑ์เงินคงเหลือขั้นต่ำ 30% แล้วครับ ✅" : "ต่ำกว่าเกณฑ์เงินคงเหลือขั้นต่ำ 30% ครับ ⚠️"),
         },
         {
           q: "เงินเดือนไปไหนบ้าง",
           a: ({ sal }) => {
             const parts = [
               ["ผ่อนหนี้", sal.debtPay],
               ["รายการหัก", sal.deduct],
               ["เหลือเข้าบัญชี", sal.net],
             ].sort((a, b) => b[1] - a[1]);
             return (
               `จากรายได้ทุก 100 บาท ไปที่ไหนบ้าง 💸\n` +
               parts.map(([n, v]) => `• ${n} ${pct(v, sal.gross)} บาท (${fmt(v)})`).join("\n") +
               `\n\nก้อนที่ใหญ่ที่สุดคือ "${parts[0][0]}" ครับ` +
               (parts[0][0] === "ผ่อนหนี้" ? " ถ้าลดตรงนี้ได้ เงินเหลือใช้จะเพิ่มขึ้นมาก ลองดูที่เมนู \"วางแผน\" นะครับ" : "")
             );
           },
         },
         {
           q: "รายได้มีอะไรบ้าง",
           a: ({ p, sal }) =>
             `รายได้ต่อเดือนของคุณ${p.short} 💰\n` +
             p.income.map((i) => `• ${i.name} ${baht(i.amount)}`).join("\n") +
             `\nรวม ${baht(sal.gross)}\n\n` +
             `เงิน กบข. (สะสม 3% และรัฐสมทบ 3%) คิดจาก "เงินเดือน" ${baht(p.income[0].amount)} เท่านั้น ไม่รวมเงินเพิ่มอื่น ๆ ครับ`,
         },
         {
           q: "ถูกหักอะไรไปบ้าง",
           a: ({ p, sal }) =>
             `รายการที่ถูกหักก่อนเข้าบัญชี (ไม่รวมหนี้) 🧾\n` +
             p.deductions.filter((d) => d.amount > 0).map((d) => `• ${d.name} ${baht(d.amount)}`).join("\n") +
             `\nรวม ${baht(sal.deduct)}\n\n` +
             `💡 เงินสะสม กบข. ${baht(p.income[0].amount * 0.03)} ไม่ได้หายไปไหน เข้าบัญชี กบข. ของคุณเอง และรัฐสมทบให้อีกเท่ากันทุกเดือนครับ`,
         },
         {
           q: "ผ่อนหนี้เดือนละเท่าไร หักจากไหนบ้าง",
           a: ({ p, sal }) => {
             const viaSalary = p.debts.filter((d) => d.via?.startsWith("หักผ่านเงินเดือน"));
             const self = p.debts.filter((d) => !d.via?.startsWith("หักผ่านเงินเดือน"));
             return (
               `ผ่อนหนี้รวมเดือนละ ${baht(sal.debtPay)} (${pct(sal.debtPay, sal.gross)}% ของรายได้) 📉\n\n` +
               (viaSalary.length ? `หักผ่านเงินเดือนโดยตรง ${baht(sum(viaSalary, "payment"))}\n` + viaSalary.map((d) => `• ${d.name} ${fmt(d.payment)}`).join("\n") + "\n\n" : "") +
               (self.length ? `ชำระเองผ่านธนาคาร ${baht(sum(self, "payment"))}\n` + self.map((d) => `• ${d.name} ${fmt(d.payment)}`).join("\n") : "")
             );
           },
         },
         {
           q: "เงินคงเหลือผ่านเกณฑ์ 30% ไหม",
           a: ({ sal }) => {
             const min30 = sal.gross * 0.3;
             return sal.net >= min30
               ? `ผ่านครับ ✅ เงินคงเหลือ ${baht(sal.net)} คิดเป็น ${Math.round(sal.netPct)}%\nเกณฑ์ขั้นต่ำ 30% คือ ${baht(min30)} ยังมีส่วนเผื่ออีก ${baht(sal.net - min30)}\n\nถ้าจะกู้เพิ่ม ค่างวดใหม่ต้องไม่เกินประมาณ ${baht(sal.net - min30)}/เดือนครับ`
               : `ยังไม่ผ่านครับ ⚠️ เงินคงเหลือ ${baht(sal.net)} (${Math.round(sal.netPct)}%) ต่ำกว่าเกณฑ์ 30% (${baht(min30)}) อยู่ ${baht(min30 - sal.net)}`;
           },
         },
       ],
     },
   
     debt: {
       title: "ภาระหนี้",
       greet: (c) => `นี่คือหน้า "ภาระหนี้" ครับ มีหนี้ทั้งหมด ${c.p.debts.length} ก้อน อยากรู้เรื่องไหนกดได้เลย 👇`,
       qs: (c) => [
         {
           q: "สรุปหนี้ทั้งหมดของฉัน",
           a: ({ p, sal, base }) =>
             `คุณ${p.short}มีหนี้ ${p.debts.length} ก้อน รวม ${baht(sum(p.debts, "balance"))}\n` +
             [...p.debts].sort((a, b) => b.balance - a.balance).map((d) => `• ${d.name} ${fmt(d.balance)} (${d.rate}%)`).join("\n") +
             `\n\nผ่อนรวมเดือนละ ${baht(sal.debtPay)} ถ้าผ่อนตามปกติจะเสียดอกเบี้ยรวม ${baht(base.totalInterest)} ครับ`,
         },
         { q: "ควรปิดหนี้ก้อนไหนก่อน", a: null },
         {
           q: "หนี้แต่ละก้อนจะหมดเมื่อไร",
           a: ({ p, base }) =>
             `ถ้าผ่อนตามปกติ ⏳\n` +
             p.debts
               .map((d) => ({ d, r: base.perDebt.find((x) => x.id === d.id) }))
               .sort((a, b) => (a.r.paidMonth ?? 9999) - (b.r.paidMonth ?? 9999))
               .map(({ d, r }) => `• ${d.name}: ${monthsText(r.paidMonth)}`)
               .join("\n") +
             `\n\nหนี้ทั้งหมดจะหมดใน ${monthsText(base.payoffMonth)} ครับ`,
         },
         c.base.remainingAtSnap > 0
           ? {
               q: "ทำไมเกษียณแล้วยังมีหนี้",
               a: ({ s, p, base, monthsToRet }) => {
                 const left = p.debts.filter((d) => base.perDebt.find((x) => x.id === d.id).balAtSnap > 0);
                 return (
                   `เพราะอีก ${Math.round(monthsToRet / 12)} ปีก็จะเกษียณ (อายุ ${s.retAge}) แต่หนี้บางก้อนต้องผ่อนนานกว่านั้นครับ\n` +
                   left.map((d) => `• ${d.name} ยังเหลือ ${fmt(base.perDebt.find((x) => x.id === d.id).balAtSnap)}`).join("\n") +
                   `\n\nรวม ${baht(base.remainingAtSnap)} และต้องผ่อนต่อเดือนละ ${baht(base.paymentAtSnap)} จากเงินบำนาญ\nลองไปที่เมนู "วางแผน" แล้วเลื่อนโปะหนี้เพิ่ม จะเห็นว่าหนี้ตอนเกษียณลดลงได้ครับ 💪`
                 );
               },
             }
           : {
               q: "หนี้จะหมดก่อนเกษียณไหม",
               a: ({ base, monthsToRet }) =>
                 `หมดก่อนครับ ✅ หนี้ทั้งหมดจะหมดใน ${monthsText(base.payoffMonth)} ขณะที่อีก ${Math.round(monthsToRet / 12)} ปีจึงจะเกษียณ\nหลังปลดหนี้แล้ว แนะนำให้นำเงินค่างวดเดิมเดือนละ ${baht(sum(c.p.debts, "payment"))} ไปออมต่อเลยครับ`,
             },
         {
           q: "ดอกเบี้ยรวมต้องจ่ายเท่าไร",
           a: ({ p, base }) => {
             const top = [...p.debts].sort((a, b) => b.rate - a.rate)[0];
             return `ถ้าผ่อนตามปกติจนหมด จะเสียดอกเบี้ยรวม ${baht(base.totalInterest)} ครับ 💸\nหนี้ที่ดอกเบี้ยแพงที่สุดคือ ${top.name} (${top.rate}% ต่อปี) ควรปิดก้อนนี้ก่อนครับ`;
           },
         },
       ],
     },
   
     plan: {
       title: "วางแผนกระแสเงินสด",
       greet: (c) => `หน้านี้ใช้ทดลองปรับรายจ่ายและเงินโปะหนี้ครับ ตอนนี้เหลือใช้จริงเดือนละ ${baht(c.leftover)} อยากถามอะไรกดได้เลย 👇`,
       qs: () => [
         {
           q: "เงินเหลือใช้จริงคิดอย่างไร",
           a: ({ s, sal, expTotal, leftover }) =>
             `เงินเหลือใช้จริง = เงินสุทธิเข้าบัญชี − ค่าใช้จ่าย − เงินโปะหนี้ 🧮\n` +
             `= ${fmt(sal.net)} − ${fmt(expTotal)} − ${fmt(s.extraPay)}\n= ${baht(leftover)}\n\n` +
             (leftover < 0 ? "ติดลบแปลว่าใช้เงินเกินตัวครับ ⚠️ ลองลดรายจ่ายหรือลดเงินโปะหนี้" : "เงินส่วนนี้ควรแบ่งไว้เป็นเงินสำรองฉุกเฉินครับ"),
         },
         {
           q: "ควรลดรายจ่ายตรงไหน",
           a: ({ s, p }) => {
             const list = p.expenses.map((e) => ({ ...e, v: s.expenses[e.id] })).sort((a, b) => b.v - a.v);
             const top = list[0];
             return (
               `รายจ่ายที่มากที่สุด 3 อันดับ 📊\n` +
               list.slice(0, 3).map((e, i) => `${i + 1}. ${e.name} ${fmt(e.v)}`).join("\n") +
               `\n\nลองเริ่มจาก "${top.name}" ถ้าลดได้ 10% จะมีเงินเพิ่มเดือนละ ${baht(top.v * 0.1)} หรือปีละ ${baht(top.v * 1.2)} ครับ`
             );
           },
         },
         {
           q: "โปะหนี้แบบไหนดี",
           a: ({ p }) => {
             const order = [...p.debts].sort((a, b) => b.rate - a.rate);
             return (
               `แนะนำ 2 เทคนิคนี้ครับ 💡\n1) โปะหนี้ดอกเบี้ยสูงก่อน ตามลำดับนี้\n` +
               order.map((d, i) => `   ${i + 1}. ${d.name} (${d.rate}%)`).join("\n") +
               `\n2) พอหนี้ก้อนไหนหมด ให้นำค่างวดเดิมไปโปะก้อนถัดไปต่อทันที\n\nเลื่อนแถบ "โปะหนี้เพิ่มต่อเดือน" เพื่อดูผลได้เลยครับ`
             );
           },
         },
         {
           q: "ทำไมไม่โปะเพิ่มก็ประหยัดได้",
           a: ({ p, base, monthsToRet }) => {
             const roll = simulateDebts(p.debts, { rollover: true, snapAt: monthsToRet });
             const card = [...p.debts].sort((a, b) => b.rate - a.rate)[0];
             return (
               `เพราะแผนนี้ใช้วิธี "ค่างวดไม่หาย" ครับ 🔁\nเช่น พอ${card.name}หมด ค่างวด ${fmt(card.payment)} บาทจะไม่กลับเข้ากระเป๋า แต่ถูกนำไปโปะหนี้ก้อนถัดไป\n\n` +
               `จ่ายเท่าเดิมทุกเดือน แต่ปลดหนี้ได้ใน ${monthsText(roll.payoffMonth)} (เดิม ${monthsText(base.payoffMonth)})\nและประหยัดดอกเบี้ย ${baht(Math.max(0, base.totalInterest - roll.totalInterest))} ครับ`
             );
           },
         },
       ],
     },
   
     retire: {
       title: "จำลองการเกษียณ",
       greet: (c) => `หน้านี้แสดงชีวิตหลังเกษียณของคุณ${c.p.short}ครับ (อายุ ${c.s.retAge} ปี) อยากรู้อะไรกดได้เลย 👇`,
       qs: () => [
         {
           q: "บำนาญของฉันคิดอย่างไร",
           a: ({ retP }) => {
             const raw = (retP.avg60 * retP.years) / 50;
             const capped = raw > retP.avg60 * 0.7;
             return (
               `สูตรบำนาญ (สมาชิก กบข.) 🧮\n= เงินเดือนเฉลี่ย 60 เดือนสุดท้าย × อายุราชการ ÷ 50\n` +
               `= ${fmt(retP.avg60)} × ${retP.years} ÷ 50\n= ${baht(raw)}\n\n` +
               (capped
                 ? `แต่บำนาญต้องไม่เกิน 70% ของเงินเดือนเฉลี่ย (${baht(retP.avg60 * 0.7)}) จึงได้ ${baht(retP.pension)}/เดือนครับ`
                 : `ไม่เกินเพดาน 70% ของเงินเดือนเฉลี่ย จึงได้ ${baht(retP.pension)}/เดือนครับ`)
             );
           },
         },
         { q: "บำเหน็จกับบำนาญต่างกันอย่างไร", a: null },
         { q: "เกษียณแล้วเงินพอไหม", a: null },
         { q: "เงิน กบข. มาจากไหนบ้าง", a: null },
         { q: "เลือกบำนาญได้ที่ไหน", a: null },
       ],
     },
   };
   
   export function pageChips(screen, c) {
     const topic = PAGE_TOPICS[screen];
     if (!topic) return null;
     return [...topic.qs(c).map((x) => x.q), "🎯 ตั้งเป้าหมาย"];
   }
   
   export function pageReply(text, c) {
     for (const topic of Object.values(PAGE_TOPICS)) {
       const hit = topic.qs(c).find((x) => x.q === text.trim());
       if (hit && hit.a) return { text: hit.a(c) };
     }
     return null;
   }
   