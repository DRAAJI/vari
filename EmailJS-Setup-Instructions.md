# تعليمات إعداد EmailJS لإرسال الطلبات

## الخطوة 1: إنشاء حساب EmailJS

1. اذهب إلى [EmailJS.com](https://www.emailjs.com/)
2. قم بإنشاء حساب جديد أو تسجيل الدخول
3. اختر الخطة المجانية (تسمح بـ 200 إيميل شهرياً)

## الخطوة 2: إعداد خدمة البريد الإلكتروني

1. في لوحة التحكم، اذهب إلى **Email Services**
2. اضغط على **Add New Service**
3. اختر **Gmail** أو أي خدمة بريد إلكتروني تفضلها
4. اتبع التعليمات لربط حسابك
5. احفظ **Service ID** (ستحتاجه لاحقاً)

## الخطوة 3: إنشاء قالب الإيميل

1. اذهب إلى **Email Templates**
2. اضغط على **Create New Template**
3. استخدم القالب التالي:

```html
Subject: طلب جديد من متجر VARITEKS-ALG

From: {{from_name}}
To: {{to_email}}

{{message}}
```

4. احفظ القالب واحفظ **Template ID**

## الخطوة 4: الحصول على المفتاح العام

1. اذهب إلى **Account** > **General**
2. انسخ **Public Key**

## الخطوة 5: تحديث الكود

1. افتح ملف `emailjs-config.js`
2. استبدل القيم التالية:
   - `YOUR_PUBLIC_KEY_HERE` بالمفتاح العام
   - `YOUR_SERVICE_ID_HERE` بمعرف الخدمة
   - `YOUR_TEMPLATE_ID_HERE` بمعرف القالب

## الخطوة 6: تحديث ملف HTML

في ملف `simple.html`، استبدل السطر:
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```

بـ:
```javascript
emailjs.init("المفتاح_العام_الخاص_بك");
```

وفي دالة `sendEmail`، قم بإلغاء التعليق عن الأسطر:
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(function(response) {
        console.log('تم إرسال الإيميل بنجاح!', response.status, response.text);
        showToast('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
    }, function(error) {
        console.log('فشل في إرسال الإيميل...', error);
        showToast('حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.');
    });
```

واستبدل `YOUR_SERVICE_ID` و `YOUR_TEMPLATE_ID` بالقيم الصحيحة.

## ملاحظات مهمة:

- الخطة المجانية تسمح بـ 200 إيميل شهرياً
- تأكد من أن البريد الإلكتروني المرسل إليه (`draajiaddi@gmail.com`) صحيح
- يمكنك اختبار الإرسال من لوحة تحكم EmailJS أولاً
- في حالة عدم عمل EmailJS، سيتم فتح تطبيق البريد الإلكتروني تلقائياً كبديل

## البديل الحالي:

حالياً، التطبيق يستخدم رابط `mailto` كبديل، والذي سيفتح تطبيق البريد الإلكتروني المثبت على الجهاز مع الرسالة معبأة مسبقاً.
