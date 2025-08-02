const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// إعداد Nodemailer
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // البريد الإلكتروني المرسل
        pass: process.env.EMAIL_PASS  // كلمة مرور التطبيق
    }
});

// دالة لإنشاء محتوى الإيميل
function createEmailHTML(orderData) {
    let itemsHTML = '';
    let total = 0;
    
    orderData.items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemsHTML += `
            <tr>
                <td style="padding: 12px; border: 1px solid #ddd; background-color: #f9f9f9;">${item.name}</td>
                <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">${item.quantity}</td>
                <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">${item.price} د.ج</td>
                <td style="padding: 12px; border: 1px solid #ddd; text-align: center; font-weight: bold;">${itemTotal} د.ج</td>
            </tr>
        `;
    });

    return `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>طلب جديد من متجر VARITEKS-ALG</title>
        </head>
        <body style="font-family: Arial, sans-serif; direction: rtl; margin: 0; padding: 20px; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                
                <!-- Header -->
                <div style="background-color: #0d9488; color: white; padding: 30px; text-align: center;">
                    <h1 style="margin: 0; font-size: 28px;">طلب جديد من متجر VARITEKS-ALG</h1>
                    <p style="margin: 10px 0 0 0; font-size: 16px;">تم استلام طلب جديد</p>
                </div>

                <!-- Customer Info -->
                <div style="padding: 30px;">
                    <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px; margin-bottom: 20px;">معلومات العميل</h2>
                    
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd; width: 30%;">الاسم الكامل:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.fullName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd;">رقم الهاتف:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.phoneNumber}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd;">البريد الإلكتروني:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.email || 'غير محدد'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd;">العنوان:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.address}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd;">المدينة:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.city}</td>
                        </tr>
                        ${orderData.customerInfo.notes ? `
                        <tr>
                            <td style="padding: 10px; font-weight: bold; background-color: #f8f9fa; border: 1px solid #ddd;">ملاحظات:</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${orderData.customerInfo.notes}</td>
                        </tr>
                        ` : ''}
                    </table>

                    <!-- Order Items -->
                    <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px; margin-bottom: 20px;">تفاصيل الطلب</h2>
                    
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                        <thead>
                            <tr style="background-color: #0d9488; color: white;">
                                <th style="padding: 15px; border: 1px solid #ddd; text-align: right;">المنتج</th>
                                <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">الكمية</th>
                                <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">السعر</th>
                                <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">الإجمالي</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHTML}
                        </tbody>
                        <tfoot>
                            <tr style="background-color: #f8f9fa; font-weight: bold; font-size: 18px;">
                                <td colspan="3" style="padding: 15px; border: 1px solid #ddd; text-align: center; color: #0d9488;">الإجمالي الكلي:</td>
                                <td style="padding: 15px; border: 1px solid #ddd; text-align: center; color: #0d9488; font-size: 20px;">${total} د.ج</td>
                            </tr>
                        </tfoot>
                    </table>

                    <!-- Order Info -->
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-top: 30px;">
                        <p style="margin: 0; color: #6b7280; text-align: center;">
                            <strong>رقم الطلب:</strong> #${orderData.orderId || Date.now()}<br>
                            <strong>تاريخ الطلب:</strong> ${new Date().toLocaleString('ar-DZ')}<br>
                            <strong>حالة الطلب:</strong> جديد - في انتظار المعالجة
                        </p>
                    </div>
                </div>

                <!-- Footer -->
                <div style="background-color: #1f2937; color: white; padding: 20px; text-align: center;">
                    <p style="margin: 0; font-size: 14px;">© 2024 VARITEKS-ALG - جميع الحقوق محفوظة</p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// API endpoint لإرسال الطلبات
app.post('/api/send-order', async (req, res) => {
    try {
        const { customerInfo, items } = req.body;

        // التحقق من البيانات المطلوبة
        if (!customerInfo || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'بيانات الطلب غير مكتملة'
            });
        }

        // التحقق من البيانات الأساسية للعميل
        if (!customerInfo.fullName || !customerInfo.phoneNumber || !customerInfo.address || !customerInfo.city) {
            return res.status(400).json({
                success: false,
                message: 'معلومات العميل غير مكتملة'
            });
        }

        // إنشاء محتوى الإيميل
        const emailHTML = createEmailHTML({ customerInfo, items });

        // إعداد الإيميل
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: 'draajiaddi@gmail.com',
            subject: `طلب جديد من متجر VARITEKS-ALG - ${customerInfo.fullName}`,
            html: emailHTML
        };

        // إرسال الإيميل
        await transporter.sendMail(mailOptions);

        // إرسال رد نجاح
        res.json({
            success: true,
            message: 'تم إرسال الطلب بنجاح',
            orderId: Date.now()
        });

        console.log(`تم إرسال طلب جديد من: ${customerInfo.fullName} - ${customerInfo.phoneNumber}`);

    } catch (error) {
        console.error('خطأ في إرسال الطلب:', error);
        res.status(500).json({
            success: false,
            message: 'حدث خطأ في إرسال الطلب',
            error: error.message
        });
    }
});

// API endpoint للاختبار
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API يعمل بشكل صحيح',
        timestamp: new Date().toISOString()
    });
});

// تشغيل الخادم
app.listen(PORT, () => {
    console.log(`🚀 الخادم يعمل على المنفذ ${PORT}`);
    console.log(`🌐 رابط الاختبار: http://localhost:${PORT}/api/test`);
});
