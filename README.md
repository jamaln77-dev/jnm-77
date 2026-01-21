# jamaln77app - إدارة حسابات وساعات العمل الإضافي

تطبيق ويب محلي عربي لإدارة الحسابات والساعات الإضافية، يعمل بدون خادم ويدعم التحويل إلى تطبيقات سطح مكتب وأندرويد/iOS.

## الميزات
- إدارة الساعات الإضافية (CRUD)
- إدارة الحسابات مع حساب الرصيد
- عرض الديون والمدفوعات
- تقارير وطباعة
- إعدادات ونسخ احتياطي
- واجهة عربية RTL مع أرقام هندية
- تصميم Neumorphism مع ثيم فاتح/مظلم

## التثبيت والتشغيل
1. قم بتحميل الملفات أو استنساخ المشروع.
2. افتح `index.html` في المتصفح.
3. كلمة المرور الافتراضية: 123

## التحويل إلى تطبيق سطح مكتب (Electron)
1. قم بتثبيت Node.js وnpm.
2. `npm install -g electron`
3. أنشئ مجلد جديد وانسخ الملفات.
4. أنشئ `package.json`:
```json
{
  "name": "jamaln77app",
  "version": "1.0.0",
  "main": "main.js",
  "scripts": {
    "start": "electron ."
  }
}
```
5. أنشئ `main.js` للإلكترون:
```javascript
const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
```
6. `npm start` للتشغيل.

## التحويل إلى تطبيق أندرويد/iOS (Capacitor)
1. قم بتثبيت Node.js وnpm.
2. `npm install -g @capacitor/core @capacitor/cli`
3. أضف Capacitor إلى المشروع: `npx cap init`
4. أضف المنصات: `npx cap add android` و `npx cap add ios`
5. بناء وبناء: `npx cap sync` ثم `npx cap open android` أو `npx cap open ios`

## البيانات التجريبية
```json
{
  "settings": {
    "companyName": "مثال الشركة",
    "taxRate": 15,
    "currency": "ريال",
    "theme": "light",
    "passwordHash": "hashed_123"
  },
  "accounts": [
    {"id":"a1","name":"أحمد","type":"مدين","balance":200,"notes":"دين مؤجل"}
  ],
  "overtime": [
    {"id":"o1","description":"عمل إضافي","place":"الموقع أ","hours":3,"date":"2026-01-09","month":1}
  ],
  "payments": []
}
```

## الترخيص
مجاني ومفتوح المصدر.