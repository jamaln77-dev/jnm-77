// Accounts.js - Accounts management

function loadAccounts() {
    const accountsList = document.getElementById('accounts-list');
    const accounts = db.getAccounts();

    accountsList.innerHTML = '';

    accounts.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'item';
        itemEl.innerHTML = `
            <div>
                <strong>${item.name}</strong> - ${item.description} - ${item.type} - ${formatArabicNumber(item.balance)} ريال - ${item.date}
            </div>
            <div class="actions">
                <button onclick="editAccount('${item.id}')">تعديل</button>
                <button onclick="deleteAccount('${item.id}')">حذف</button>
            </div>
        `;
        accountsList.appendChild(itemEl);
    });

    // Add button
    const addBtn = document.getElementById('add-account-btn');
    addBtn.onclick = () => showAccountForm();
}

function showAccountForm(account = null) {
    const formHtml = `
        <h2>${account ? 'تعديل حساب' : 'إضافة حساب'}</h2>
        <form id="account-form">
            <input type="text" id="name" placeholder="الاسم" required value="${account ? account.name : ''}">
            <input type="text" id="description" placeholder="الوصف" required value="${account ? account.description : ''}">
            <select id="type" required>
                <option value="له" ${account && account.type === 'له' ? 'selected' : ''}>له</option>
                <option value="عليه" ${account && account.type === 'عليه' ? 'selected' : ''}>عليه</option>
            </select>
            <input type="number" id="amount" placeholder="المبلغ" step="0.01" required value="${account ? account.amount : ''}">
            <input type="date" id="date" required value="${account ? account.date : ''}">
            <button type="submit">${account ? 'تحديث' : 'إضافة'}</button>
        </form>
    `;

    showModal(formHtml);

    const form = document.getElementById('account-form');
    form.onsubmit = (e) => {
        e.preventDefault();
        const type = document.getElementById('type').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const balance = type === 'له' ? amount : -amount;

        const data = {
            name: document.getElementById('name').value,
            description: document.getElementById('description').value,
            type: type,
            amount: amount,
            balance: balance,
            date: document.getElementById('date').value
        };

        if (account) {
            data.id = account.id;
        }

        db.saveAccount(data);
        document.getElementById('modal').classList.add('hidden');
        loadAccounts();
        loadDashboard(); // Update stats
    };
}

function editAccount(id) {
    const account = db.getAccounts().find(a => a.id === id);
    if (account) {
        showAccountForm(account);
    }
}

function deleteAccount(id) {
    if (confirm('هل أنت متأكد من حذف هذا الحساب؟')) {
        db.deleteAccount(id);
        loadAccounts();
        loadDashboard();
    }
}