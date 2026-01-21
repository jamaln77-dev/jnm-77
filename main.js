// main.js - Main application logic

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Skip login for demo
    showMainApp();

    // Login form
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', handleLogin);

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', handleLogout);

    // Navigation
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
        });
    });

    // Modal close
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Apply theme
    applyTheme();
}

async function handleLogin(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');

    if (await db.verifyPassword(password)) {
        localStorage.setItem('jamaln77app_logged_in', 'true');
        showMainApp();
        errorEl.textContent = '';
    } else {
        errorEl.textContent = 'كلمة المرور غير صحيحة';
    }
}

function handleLogout() {
    localStorage.removeItem('jamaln77app_logged_in');
    showLoginScreen();
}

function showLoginScreen() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('main-app').classList.add('hidden');
}

function showMainApp() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    showPage('dashboard');
}

function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update active nav
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Load page content
    switch (pageId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'overtime':
            loadOvertime();
            break;
        case 'accounts':
            loadAccounts();
            break;
        case 'debts':
            loadDebts();
            break;
        case 'reports':
            loadReports();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

function applyTheme() {
    const settings = db.getSettings();
    document.documentElement.setAttribute('data-theme', settings.theme || 'light');
}

function showModal(content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = content;
    modal.classList.remove('hidden');
}

// Utility to format numbers in Arabic
function formatArabicNumber(num) {
    return db.toArabicNumeral(num);
}