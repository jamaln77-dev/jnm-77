// app.js - General app functions

function loadDebts() {
    const accounts = db.getAccounts();
    const payments = db.getPayments();

    const debtorsList = document.getElementById('debtors-list');
    const creditorsList = document.getElementById('creditors-list');
    const paymentsList = document.getElementById('payments-list');

    // Debtors (negative balance)
    debtorsList.innerHTML = '<h2>المدينون</h2>';
    accounts.filter(a => a.balance < 0).forEach(account => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `<strong>${account.name}</strong> - ${formatArabicNumber(Math.abs(account.balance))} ريال`;
        debtorsList.appendChild(item);
    });

    // Creditors (positive balance)
    creditorsList.innerHTML = '<h2>الدائنون</h2>';
    accounts.filter(a => a.balance > 0).forEach(account => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `<strong>${account.name}</strong> - ${formatArabicNumber(account.balance)} ريال`;
        creditorsList.appendChild(item);
    });

    // Payments
    paymentsList.innerHTML = '<h2>المدفوعات</h2>';
    payments.forEach(payment => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `
            <div>${payment.description} - ${formatArabicNumber(payment.amount)} ريال - ${payment.date}</div>
            <div class="actions">
                <button onclick="deletePayment('${payment.id}')">حذف</button>
            </div>
        `;
        paymentsList.appendChild(item);
    });

    // Add payment button
    const addBtn = document.getElementById('add-payment-btn');
    addBtn.onclick = () => showPaymentForm();
}

function showPaymentForm(payment = null) {
    const formHtml = `
        <h2>${payment ? 'تعديل دفعة' : 'إضافة دفعة'}</h2>
        <form id="payment-form">
            <input type="text" id="payment-description" placeholder="الوصف" required value="${payment ? payment.description : ''}">
            <input type="number" id="payment-amount" placeholder="المبلغ" step="0.01" required value="${payment ? payment.amount : ''}">
            <input type="date" id="payment-date" required value="${payment ? payment.date : ''}">
            <button type="submit">${payment ? 'تحديث' : 'إضافة'}</button>
        </form>
    `;

    showModal(formHtml);

    const form = document.getElementById('payment-form');
    form.onsubmit = (e) => {
        e.preventDefault();
        const data = {
            description: document.getElementById('payment-description').value,
            amount: parseFloat(document.getElementById('payment-amount').value),
            date: document.getElementById('payment-date').value
        };

        if (payment) {
            data.id = payment.id;
        }

        db.savePayment(data);
        document.getElementById('modal').classList.add('hidden');
        loadDebts();
    };
}

function deletePayment(id) {
    if (confirm('هل أنت متأكد من حذف هذه الدفعة؟')) {
        db.deletePayment(id);
        loadDebts();
    }
}