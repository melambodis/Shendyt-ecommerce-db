import data from '../db.json' with { type: 'json' };

export default function handler(req, res) {
  // 👇 إضافة إعدادات CORS لحل مشكلة "Cross-Origin Request Blocked"
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 👇 في حال كان الطلب من نوع OPTIONS (طلب تحقق من CORS)
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 👇 إرسال البيانات الفعلية من db.json
  return res.status(200).json(data);
}
