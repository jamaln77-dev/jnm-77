// dashboard.js - Dashboard functionality

function loadDashboard() {
    const overtime = db.getOvertime();
    const accounts = db.getAccounts();

    // Calculate daily overtime
    const today = new Date().toISOString().split('T')[0];
    const dailyOvertime = overtime
        .filter(o => o.date === today)
        .reduce((sum, o) => sum + parseFloat(o.hours || 0), 0);

    // Calculate total balance
    const totalBalance = accounts.reduce((sum, a) => {
        const amount = parseFloat(a.balance || 0);
        return a.type === 'له' ? sum + amount : sum - amount;
    }, 0);

    // Calculate monthly hours
    const currentMonth = new Date().getMonth() + 1;
    const monthlyHours = overtime
        .filter(o => parseInt(o.month) === currentMonth)
        .reduce((sum, o) => sum + parseFloat(o.hours || 0), 0);

    // Update UI
    document.getElementById('daily-overtime').textContent = formatArabicNumber(dailyOvertime.toFixed(1));
    document.getElementById('total-balance').textContent = formatArabicNumber(totalBalance.toFixed(2)) + ' ريال';
    document.getElementById('monthly-hours').textContent = formatArabicNumber(monthlyHours.toFixed(1));

    // TODO: Add charts and alerts
}