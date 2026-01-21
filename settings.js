// settings.js - Settings and backup

function loadSettings() {
    const settings = db.getSettings();
    document.getElementById('company-name').value = settings.companyName || '';
    document.getElementById('tax-rate').value = settings.taxRate || '';
    document.getElementById('theme').value = settings.theme || 'light';

    // Settings form
    const settingsForm = document.getElementById('settings-form');
    settingsForm.onsubmit = async (e) => {
        e.preventDefault();
        const newSettings = {
            companyName: document.getElementById('company-name').value,
            taxRate: parseFloat(document.getElementById('tax-rate').value),
            theme: document.getElementById('theme').value
        };
        db.saveSettings(newSettings);
        applyTheme();
        alert('تم حفظ الإعدادات');
    };

    // Password form
    const passwordForm = document.getElementById('password-form');
    passwordForm.onsubmit = async (e) => {
        e.preventDefault();
        const current = document.getElementById('current-password').value;
        const newPass = document.getElementById('new-password').value;

        if (await db.verifyPassword(current)) {
            const hashed = await db.hashPassword(newPass);
            db.saveSettings({ passwordHash: hashed });
            alert('تم تغيير كلمة المرور');
            document.getElementById('password-form').reset();
        } else {
            alert('كلمة المرور الحالية غير صحيحة');
        }
    };
}

function exportData() {
    const data = db.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jamaln77app_backup.json';
    a.click();
    URL.revokeObjectURL(url);
}

function importData() {
    const fileInput = document.getElementById('import-file');
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const json = e.target.result;
            if (db.importData(json)) {
                alert('تم استيراد البيانات بنجاح');
                location.reload(); // Reload to apply changes
            } else {
                alert('خطأ في ملف البيانات');
            }
        };
        reader.readAsText(file);
    }
}