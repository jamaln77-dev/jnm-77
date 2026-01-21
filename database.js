// database.js - Local Storage Abstraction

class Database {
    constructor() {
        this.storageKey = 'jamaln77app_data_v2';
        this.initData();
    }

    initData() {
        if (!localStorage.getItem(this.storageKey)) {
            const defaultData = {
                settings: {
                    companyName: 'مثال الشركة',
                    taxRate: 15,
                    currency: 'ريال',
                    theme: 'light',
                    passwordHash: this.hashPassword('123'), // Default password
                    logo: null
                },
                accounts: [],
                overtime: [],
                payments: []
            };
            this.saveData(defaultData);
        }
    }

    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : {};
    }

    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // Settings
    getSettings() {
        return this.getData().settings || {};
    }

    saveSettings(settings) {
        const data = this.getData();
        data.settings = { ...data.settings, ...settings };
        this.saveData(data);
    }

    // Accounts
    getAccounts() {
        return this.getData().accounts || [];
    }

    saveAccount(account) {
        const data = this.getData();
        if (account.id) {
            const index = data.accounts.findIndex(a => a.id === account.id);
            if (index !== -1) {
                data.accounts[index] = account;
            }
        } else {
            account.id = Date.now().toString();
            data.accounts.push(account);
        }
        this.saveData(data);
        return account.id;
    }

    deleteAccount(id) {
        const data = this.getData();
        data.accounts = data.accounts.filter(a => a.id !== id);
        this.saveData(data);
    }

    // Overtime
    getOvertime() {
        return this.getData().overtime || [];
    }

    saveOvertime(overtime) {
        const data = this.getData();
        if (overtime.id) {
            const index = data.overtime.findIndex(o => o.id === overtime.id);
            if (index !== -1) {
                data.overtime[index] = overtime;
            }
        } else {
            overtime.id = Date.now().toString();
            data.overtime.push(overtime);
        }
        this.saveData(data);
        return overtime.id;
    }

    deleteOvertime(id) {
        const data = this.getData();
        data.overtime = data.overtime.filter(o => o.id !== id);
        this.saveData(data);
    }

    // Payments
    getPayments() {
        return this.getData().payments || [];
    }

    savePayment(payment) {
        const data = this.getData();
        if (payment.id) {
            const index = data.payments.findIndex(p => p.id === payment.id);
            if (index !== -1) {
                data.payments[index] = payment;
            }
        } else {
            payment.id = Date.now().toString();
            data.payments.push(payment);
        }
        this.saveData(data);
        return payment.id;
    }

    deletePayment(id) {
        const data = this.getData();
        data.payments = data.payments.filter(p => p.id !== id);
        this.saveData(data);
    }

    // Password hashing (simple for demo)
    async hashPassword(password) {
        return 'hashed_' + password; // Temporary simple hash
    }

    async verifyPassword(password) {
        const hashed = await this.hashPassword(password);
        const settings = this.getSettings();
        return hashed === settings.passwordHash;
    }

    // Export/Import
    exportData() {
        return JSON.stringify(this.getData(), null, 2);
    }

    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            this.saveData(data);
            return true;
        } catch (e) {
            return false;
        }
    }

    // Utility to convert to Arabic numerals
    toArabicNumeral(num) {
        const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        return num.toString().replace(/\d/g, d => arabicDigits[d]);
    }
}

const db = new Database();