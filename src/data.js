/* ข้อมูลจำลองสำหรับการสาธิตเท่านั้น (Mock data) — ไม่ใช่ข้อมูลจริงของบุคคลใด */

export const PERSONAS = {
  senior: {
    key: "senior",
    label: "ใกล้เกษียณ",
    name: "นายสมชาย รักษ์ไทย",
    short: "สมชาย",
    position: "ครู วิทยฐานะชำนาญการพิเศษ",
    agency: "สำนักงานเขตพื้นที่การศึกษาประถมศึกษา",
    age: 55,
    startAge: 25, // อายุที่เริ่มรับราชการ
    income: [
      { name: "เงินเดือน", amount: 52000 },
      { name: "เงินวิทยฐานะ", amount: 5600 },
      { name: "ค่าตอบแทนวิทยฐานะ", amount: 5600 },
    ],
    deductions: [
      { name: "ภาษีหัก ณ ที่จ่าย", amount: 2100 },
      { name: "เงินสะสม กบข. (3%)", amount: 1560 },
      { name: "ฌาปนกิจสงเคราะห์", amount: 300 },
      { name: "ค่าหุ้นสหกรณ์", amount: 1500 },
    ],
    debts: [
      { id: "coop", name: "สหกรณ์ออมทรัพย์ครู (เงินกู้สามัญ)", icon: "🏫", balance: 1200000, rate: 5.5, payment: 14000, via: "หักผ่านเงินเดือน (สหกรณ์)" },
      { id: "home", name: "สินเชื่อบ้าน ธอส.", icon: "🏠", balance: 650000, rate: 3.5, payment: 8500, via: "หักผ่านเงินเดือน (โครงการสวัสดิการ ธอส.)" },
      { id: "gsb", name: "สินเชื่อสวัสดิการ ธนาคารออมสิน", icon: "🏦", balance: 300000, rate: 6.5, payment: 6000, via: "หักผ่านเงินเดือน (โครงการสวัสดิการออมสิน)" },
      { id: "card", name: "บัตรเครดิต", icon: "💳", balance: 25000, rate: 16, payment: 2500, via: "ชำระเองผ่านธนาคาร" },
    ],
    expenses: [
      { id: "food", name: "อาหารและของใช้", icon: "🍚", amount: 8000, min: 3000, max: 15000 },
      { id: "travel", name: "เดินทาง / น้ำมันรถ", icon: "🚗", amount: 3500, min: 1000, max: 8000 },
      { id: "home", name: "ค่าน้ำ ค่าไฟ ค่าโทรศัพท์", icon: "💡", amount: 3000, min: 1000, max: 6000 },
      { id: "family", name: "ครอบครัว / ลูก / พ่อแม่", icon: "👨‍👩‍👧", amount: 5000, min: 0, max: 12000 },
      { id: "other", name: "อื่น ๆ / สังสรรค์", icon: "🎉", amount: 2000, min: 0, max: 6000 },
    ],
    gpfBalance: 1450000,
  },
  junior: {
    key: "junior",
    label: "บรรจุใหม่",
    name: "นางสาวพิมพ์ชนก ใจงาม",
    short: "พิมพ์ชนก",
    position: "นักวิชาการคอมพิวเตอร์ปฏิบัติการ",
    agency: "กรมบัญชีกลาง (สมมติ)",
    age: 25,
    startAge: 24,
    income: [
      { name: "เงินเดือน", amount: 18000 },
      { name: "เงินช่วยเหลือค่าครองชีพ", amount: 1000 },
    ],
    deductions: [
      { name: "ภาษีหัก ณ ที่จ่าย", amount: 0 },
      { name: "เงินสะสม กบข. (3%)", amount: 540 },
      { name: "ค่าหุ้นสหกรณ์", amount: 500 },
    ],
    debts: [
      { id: "car", name: "สินเชื่อรถยนต์", icon: "🚗", balance: 380000, rate: 4.5, payment: 7800, via: "ชำระเองผ่านธนาคาร" },
      { id: "slf", name: "กองทุน กยศ.", icon: "🎓", balance: 180000, rate: 1, payment: 1500, via: "หักผ่านเงินเดือน (กยศ.)" },
      { id: "card", name: "บัตรเครดิต", icon: "💳", balance: 15000, rate: 16, payment: 1500, via: "ชำระเองผ่านธนาคาร" },
    ],
    expenses: [
      { id: "food", name: "อาหารและของใช้", icon: "🍚", amount: 2500, min: 1500, max: 7000 },
      { id: "travel", name: "เดินทาง / น้ำมันรถ", icon: "⛽", amount: 1000, min: 500, max: 4000 },
      { id: "home", name: "ค่าหอ ค่าน้ำ ค่าไฟ", icon: "🏢", amount: 1500, min: 0, max: 5000 },
      { id: "family", name: "ให้พ่อแม่", icon: "👪", amount: 500, min: 0, max: 4000 },
      { id: "other", name: "อื่น ๆ / ช้อปปิ้ง", icon: "🛍️", amount: 500, min: 0, max: 4000 },
    ],
    gpfBalance: 20000,
  },
};

export const CONSENT_SOURCES = [
  { id: "salary", icon: "💼", title: "ข้อมูลเงินเดือนและรายการหัก", from: "ระบบจ่ายตรงเงินเดือน กรมบัญชีกลาง", required: true },
  { id: "gpf", icon: "🛡️", title: "ยอดเงินสมาชิก กบข.", from: "กองทุนบำเหน็จบำนาญข้าราชการ (กบข.)", required: true },
  { id: "coop", icon: "🏫", title: "หนี้สหกรณ์ออมทรัพย์", from: "สหกรณ์ที่ท่านเป็นสมาชิก", required: false },
  { id: "bank", icon: "🏦", title: "สินเชื่อธนาคาร / บัตรเครดิต", from: "ข้อมูลเครดิต (เครดิตบูโร)", required: false },
  { id: "hr", icon: "📋", title: "ประวัติการรับราชการ", from: "หน่วยงานต้นสังกัด", required: false },
];
