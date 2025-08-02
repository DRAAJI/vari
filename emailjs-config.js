// تكوين EmailJS
// للحصول على هذه المفاتيح، قم بزيارة: https://www.emailjs.com/

const EMAILJS_CONFIG = {
    // المفتاح العام من EmailJS
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY_HERE',
    
    // معرف الخدمة (Service ID)
    SERVICE_ID: 'YOUR_SERVICE_ID_HERE',
    
    // معرف القالب (Template ID)
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID_HERE'
};

// دالة لتهيئة EmailJS
function initEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        console.log('تم تهيئة EmailJS بنجاح');
    } else {
        console.error('EmailJS غير محمل');
    }
}

// دالة لإرسال الإيميل باستخدام EmailJS
function sendEmailWithEmailJS(templateParams) {
    return emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
    );
}

// تصدير التكوين للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EMAILJS_CONFIG;
}
