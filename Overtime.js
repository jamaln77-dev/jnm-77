// Overtime.js - Overtime management

const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function loadOvertime() {
    const overtimeList = document.getElementById('overtime-list');
    const overtime = db.getOvertime();

    overtimeList.innerHTML = '';

    overtime.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'item';
        itemEl.innerHTML = `
            <div>
                <strong>${item.description}</strong> - ${item.place} - ${formatArabicNumber(item.hours)} ساعة - ${item.date} - شهر ${monthNames[parseInt(item.month)-1]} (${formatArabicNumber(item.month)})
            </div>
            <div class="actions">
                <button onclick="editOvertime('${item.id}')">تعديل</button>
                <button onclick="deleteOvertime('${item.id}')">حذف</button>
            </div>
        `;
        overtimeList.appendChild(itemEl);
    });

    // Add button
    const addBtn = document.getElementById('add-overtime-btn');
    addBtn.onclick = () => showOvertimeForm();
}

function showOvertimeForm(overtime = null) {
    const formHtml = `
        <h2>${overtime ? 'تعديل ساعة عمل إضافي' : 'إضافة ساعة عمل إضافي'}</h2>
        <form id="overtime-form">
            <input type="text" id="description" placeholder="الوصف" required value="${overtime ? overtime.description : ''}">
            <input type="text" id="place" placeholder="المكان" required value="${overtime ? overtime.place : ''}">
            <input type="number" id="hours" placeholder="عدد الساعات" step="0.5" required value="${overtime ? overtime.hours : ''}">
            <input type="date" id="date" required value="${overtime ? overtime.date : ''}">
            <select id="month" required>
                ${monthNames.map((name, i) => `<option value="${i+1}" ${overtime && overtime.month == i+1 ? 'selected' : ''}>${name} (${formatArabicNumber(i+1)})</option>`).join('')}
            </select>
            <button type="submit">${overtime ? 'تحديث' : 'إضافة'}</button>
        </form>
    `;

    showModal(formHtml);

    const form = document.getElementById('overtime-form');
    form.onsubmit = (e) => {
        e.preventDefault();
        const data = {
            description: document.getElementById('description').value,
            place: document.getElementById('place').value,
            hours: parseFloat(document.getElementById('hours').value),
            date: document.getElementById('date').value,
            month: parseInt(document.getElementById('month').value)
        };

        if (overtime) {
            data.id = overtime.id;
        }

        db.saveOvertime(data);
        document.getElementById('modal').classList.add('hidden');
        loadOvertime();
        loadDashboard(); // Update stats
    };
}

function editOvertime(id) {
    const overtime = db.getOvertime().find(o => o.id === id);
    if (overtime) {
        showOvertimeForm(overtime);
    }
}

function deleteOvertime(id) {
    if (confirm('هل أنت متأكد من حذف هذا السجل؟')) {
        db.deleteOvertime(id);
        loadOvertime();
        loadDashboard();
    }
}