@echo off
echo ========================================
echo       تشغيل API متجر VARITEKS-ALG
echo ========================================
echo.

echo جاري التحقق من Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js غير مثبت!
    echo يرجى تحميل وتثبيت Node.js من: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js مثبت بنجاح
echo.

echo جاري التحقق من المكتبات...
if not exist "node_modules" (
    echo 📦 تثبيت المكتبات المطلوبة...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ فشل في تثبيت المكتبات
        pause
        exit /b 1
    )
    echo ✅ تم تثبيت المكتبات بنجاح
) else (
    echo ✅ المكتبات مثبتة مسبقاً
)

echo.
echo جاري التحقق من إعدادات البريد الإلكتروني...
findstr /C:"your-email@gmail.com" .env >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  تحذير: يرجى تحديث إعدادات البريد الإلكتروني في ملف .env
    echo.
)

echo 🚀 تشغيل API...
echo.
echo ✅ API يعمل على: http://localhost:3000
echo ✅ افتح store-api.html في المتصفح
echo.
echo للإيقاف: اضغط Ctrl+C
echo ========================================
echo.

npm start
