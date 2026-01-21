// reports.js - Reports and printing

function loadReports() {
    document.getElementById('report-content').innerHTML = '';
}

function generateOvertimeReport() {
    const overtime = db.getOvertime();
    const totalHours = overtime.reduce((sum, o) => sum + parseFloat(o.hours), 0);

    let html = `
        <h2>تقرير الساعات الإضافية</h2>
        <table>
            <thead>
                <tr>
                    <th>الوصف</th>
                    <th>المكان</th>
                    <th>الساعات</th>
                    <th>التاريخ</th>
                    <th>الشهر</th>
                </tr>
            </thead>
            <tbody>
    `;

    overtime.forEach(o => {
        html += `
            <tr>
                <td>${o.description}</td>
                <td>${o.place}</td>
                <td>${formatArabicNumber(o.hours)}</td>
                <td>${o.date}</td>
                <td>${formatArabicNumber(o.month)}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <p>إجمالي الساعات: ${formatArabicNumber(totalHours.toFixed(1))}</p>
        <button onclick="printReport(this.previousElementSibling)">طباعة</button>
    `;

    document.getElementById('report-content').innerHTML = html;
}

function generateAccountsReport() {
    const accounts = db.getAccounts();
    const totalBalance = accounts.reduce((sum, a) => sum + parseFloat(a.balance), 0);

    let html = `
        <h2>تقرير الحسابات</h2>
        <table>
            <thead>
                <tr>
                    <th>الاسم</th>
                    <th>الوصف</th>
                    <th>النوع</th>
                    <th>الرصيد</th>
                    <th>التاريخ</th>
                </tr>
            </thead>
            <tbody>
    `;

    accounts.forEach(a => {
        html += `
            <tr>
                <td>${a.name}</td>
                <td>${a.description}</td>
                <td>${a.type}</td>
                <td>${formatArabicNumber(a.balance)}</td>
                <td>${a.date}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <p>إجمالي الرصيد: ${formatArabicNumber(totalBalance.toFixed(2))} ريال</p>
        <button onclick="printReport(this.previousElementSibling)">طباعة</button>
    `;

    document.getElementById('report-content').innerHTML = html;
}

function generateDebtsReport() {
    const accounts = db.getAccounts();
    const payments = db.getPayments();

    let html = `
        <h2>تقرير الديون والمدفوعات</h2>
        <h3>المدينون</h3>
        <table>
            <thead>
                <tr>
                    <th>الاسم</th>
                    <th>المبلغ</th>
                </tr>
            </thead>
            <tbody>
    `;

    accounts.filter(a => a.balance < 0).forEach(a => {
        html += `
            <tr>
                <td>${a.name}</td>
                <td>${formatArabicNumber(Math.abs(a.balance))}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <h3>المدفوعات</h3>
        <table>
            <thead>
                <tr>
                    <th>الوصف</th>
                    <th>المبلغ</th>
                    <th>التاريخ</th>
                </tr>
            </thead>
            <tbody>
    `;

    payments.forEach(p => {
        html += `
            <tr>
                <td>${p.description}</td>
                <td>${formatArabicNumber(p.amount)}</td>
                <td>${p.date}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <button onclick="printReport(this.previousElementSibling)">طباعة</button>
    `;

    document.getElementById('report-content').innerHTML = html;
}

function printReport(content) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>تقرير</title>
                <style>
                    body { font-family: Arial, sans-serif; direction: rtl; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: right; }
                    th { background-color: #f2f2f2; }
                </style>
            </head>
            <body>
                ${content.outerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}