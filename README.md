# API متجر VARITEKS-ALG

## 🚀 تعليمات التشغيل السريع

### الخطوة 1: تثبيت Node.js
1. حمل وثبت Node.js من [nodejs.org](https://nodejs.org/)
2. تأكد من التثبيت بتشغيل: `node --version`

### الخطوة 2: تثبيت المكتبات
افتح Terminal/Command Prompt في مجلد المشروع وشغل:
```bash
npm install
```

### الخطوة 3: إعداد البريد الإلكتروني
1. افتح ملف `.env`
2. استبدل `your-email@gmail.com` ببريدك الإلكتروني
3. احصل على كلمة مرور التطبيق من Gmail:
   - اذهب إلى [Google Account Settings](https://myaccount.google.com/)
   - Security > 2-Step Verification
   - App passwords > Generate new password
   - انسخ كلمة المرور واستبدل `your-app-password`

### الخطوة 4: تشغيل API
```bash
npm start
```

### الخطوة 5: فتح الموقع
افتح `store-api.html` في المتصفح

---

## 📧 إعداد Gmail

### إنشاء كلمة مرور التطبيق:
1. اذهب إلى [Google Account](https://myaccount.google.com/)
2. اختر **Security** من القائمة الجانبية
3. تأكد من تفعيل **2-Step Verification**
4. اختر **App passwords**
5. اختر **Mail** و **Other (custom name)**
6. اكتب "VARITEKS API" كاسم
7. انسخ كلمة المرور المُنشأة
8. ضعها في ملف `.env`

---

## 🔧 ملفات المشروع

- `server.js` - خادم API الرئيسي
- `store-api.html` - واجهة المتجر
- `package.json` - إعدادات المشروع
- `.env` - إعدادات البريد الإلكتروني
- `README.md` - هذا الملف

---

## 🌐 API Endpoints

### POST /api/send-order
إرسال طلب جديد

**Body:**
```json
{
  "customerInfo": {
    "fullName": "اسم العميل",
    "phoneNumber": "0555123456",
    "email": "customer@email.com",
    "address": "العنوان",
    "city": "المدينة",
    "notes": "ملاحظات"
  },
  "items": [
    {
      "id": 1,
      "name": "سند للركبة",
      "price": 2500,
      "quantity": 2
    }
  ]
}
```

### GET /api/test
اختبار حالة API

---

## 🛠️ استكشاف الأخطاء

### المشكلة: "لا يمكن الاتصال بـ API"
**الحل:**
1. تأكد من تشغيل `npm start`
2. تحقق من أن المنفذ 3000 غير مستخدم
3. تأكد من عنوان API في `store-api.html`

### المشكلة: "فشل في إرسال الإيميل"
**الحل:**
1. تحقق من إعدادات `.env`
2. تأكد من كلمة مرور التطبيق صحيحة
3. تأكد من تفعيل 2-Step Verification

### المشكلة: "CORS Error"
**الحل:**
- API يدعم CORS تلقائياً
- تأكد من فتح الملف من نفس الخادم

---

## 📱 الاستخدام

1. **أضف منتجات إلى السلة**
2. **اضغط "إتمام الشراء"**
3. **املأ معلومات العميل**
4. **اضغط "تأكيد الطلب"**
5. **سيصل الإيميل تلقائياً إلى `draajiaddi@gmail.com`**

---

## 🎯 المميزات

✅ **إرسال تلقائي للإيميلات**
✅ **تصميم HTML احترافي للإيميلات**
✅ **معلومات مفصلة عن الطلب**
✅ **واجهة سهلة الاستخدام**
✅ **معالجة الأخطاء**
✅ **رسائل تأكيد**

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. تحقق من console في المتصفح (F12)
2. تحقق من logs في Terminal
3. تأكد من إعدادات Gmail صحيحة
