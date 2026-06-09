const STORAGE_SESSION = 'bankDashboardSession';
const STORAGE_SETTINGS = 'bankDashboardSettings';
const STORAGE_PROFILE = 'bankDashboardProfile';
const CREDENTIALS = { email: 'usuario@banco.com', password: '123456' };

const loginScreen = document.getElementById('loginScreen');
const dashboardShell = document.getElementById('dashboardShell');
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const menuButtons = document.querySelectorAll('.menu-item');
const panels = document.querySelectorAll('.page');
const toggleVisibility = document.getElementById('toggleVisibility');
const totalBalance = document.getElementById('totalBalance');
const homeCards = document.getElementById('homeCards');
const cardsPage = document.getElementById('cardsPage');
const recentTransactions = document.getElementById('recentTransactions');
const statementTransactions = document.getElementById('statementTransactions');
const notificationList = document.getElementById('notificationList');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const markNotificationsRead = document.getElementById('markNotificationsRead');
const logoutButton = document.getElementById('logoutButton');
const profileForm = document.getElementById('profileForm');
const profileNameHeader = document.getElementById('profileNameHeader');
const userNameHeader = document.getElementById('userNameHeader');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const profileCPF = document.getElementById('profileCPF');
const profilePhone = document.getElementById('profilePhone');
const profileAddress = document.getElementById('profileAddress');
const togglePurchaseAlerts = document.getElementById('togglePurchaseAlerts');
const toggleLimitAlerts = document.getElementById('toggleLimitAlerts');
const togglePromotions = document.getElementById('togglePromotions');
const toggleDueReminders = document.getElementById('toggleDueReminders');

const spendingChartCanvas = document.getElementById('spendingChart');
const categoryChartCanvas = document.getElementById('categoryChart');

const cards = [
  {
    title: 'Cartão Servidor',
    amount: 'R$3.000,00',
    limit: 'R$3.000,00',
    usage: 100,
    theme: '#e8f3ff',
    text: '#0f2d72',
    number: '**** 4829',
  },
  {
    title: 'Cartão Salário Vip',
    amount: 'R$1.000,00',
    limit: 'R$2.000,00',
    usage: 50,
    theme: '#ffe8ee',
    text: '#a82335',
    number: '**** 2422',
  },
  {
    title: 'Vale Alimentação',
    amount: 'R$400,00',
    limit: 'R$1.000,00',
    usage: 40,
    theme: '#e8fff1',
    text: '#155e3f',
    number: '**** 5456',
  },
];

const cardDetails = [
  {
    type: 'Cred Vip',
    label: 'Cartão Servidor',
    number: '4004 3003 2002 4829',
    valid: '05/30',
    cvv: '700',
    available: 'R$0,00',
    limit: 'R$3.000,00',
    usage: 100,
    color: '#0f2d72',
    hideNumber: true,
  },
  {
    type: 'Cred Vip',
    label: 'Cartão Salário Vip',
    number: '0102 0304 0506 2422',
    valid: '05/29',
    cvv: '800',
    available: 'R$1.000,00',
    limit: 'R$2.000,00',
    usage: 50,
    color: '#d71e2a',
  },
  {
    type: 'Cred Vip',
    label: 'Private Label',
    number: '6542 7894 1234 0548',
    valid: '06/28',
    cvv: '555',
    available: 'R$1.000,00',
    limit: 'R$3.000,00',
    usage: 33,
    color: '#000000',
  },
  {
    type: 'Cred Vip',
    label: 'Vale Alimentação',
    number: '7531 3159 4682 5456',
    valid: '06/31',
    cvv: '456',
    available: 'R$600,00',
    limit: 'R$1.000,00',
    usage: 60,
    color: '#0b7d64',
  },
  {
    type: 'Cred Vip',
    label: 'Vale Presente',
    number: '7410 0258 9630 5432',
    valid: '09/32',
    cvv: '781',
    available: 'R$900,00',
    limit: 'R$1.000,00',
    usage: 10,
    color: '#a67c22',
  },
];

const transactions = [
  { title: 'Supermercado', date: 'Hoje, 14:30', category: 'Alimentação', card: 'Vale Alimentação', amount: 'R$200,00' },
  { title: 'Panificadora', date: 'Hoje, 08:30', category: 'Alimentação', card: 'Servidor', amount: 'R$10,00' },
  { title: 'Lava-Jato', date: 'Hoje, 07:00', category: 'Serviços', card: 'Servidor', amount: 'R$35,00' },
  { title: 'Confeitaria', date: 'Ontem, 18:30', category: 'Alimentação', card: 'Servidor', amount: 'R$50,00' },
  { title: 'Cabeleireiro', date: '05/10/2025, 14:30', category: 'Serviços', card: 'Servidor', amount: 'R$20,00' },
  { title: 'Lanchonete', date: '05/10/2025, 10:15', category: 'Alimentação', card: 'Servidor', amount: 'R$15,00' },
  { title: 'Pizzaria', date: '04/10/2025, 18:30', category: 'Alimentação', card: 'Servidor', amount: 'R$250,00' },
  { title: 'Restaurante', date: '02/10/2025, 23:30', category: 'Alimentação', card: 'Servidor', amount: 'R$550,00' },
];

const notifications = [
  { title: 'Compra aprovada', message: 'Supermercado - R$245,80', time: '2 horas', read: false },
  { title: 'Limite Próximo', message: 'Você utilizou 85% do limite do Cartão Servidor', time: '5 horas', read: false },
  { title: 'Compra aprovada', message: 'Panificadora - R$20,00', time: 'Ontem', read: false },
];

const spendingHistory = [
  { label: 'Mai', value: 4800 },
  { label: 'Jun', value: 5200 },
  { label: 'Jul', value: 4300 },
  { label: 'Ago', value: 5700 },
  { label: 'Set', value: 4900 },
];

const categorySpending = [
  { label: 'Alimentação', value: 4200, color: '#1d6dff' },
  { label: 'Transporte', value: 1450, color: '#ff8a1f' },
  { label: 'Serviços', value: 980, color: '#0c9d74' },
  { label: 'Lazer', value: 740, color: '#8e44ad' },
];

const defaultSettings = {
  hiddenValues: false,
  activePanel: 'panel-home',
  purchaseAlerts: true,
  limitAlerts: true,
  promotions: true,
  dueReminders: true,
};

const defaultProfile = {
  name: 'Carlos Eduardo',
  email: 'usuario@banco.com',
  cpf: '123.456.789-10',
  phone: '(99) 99999-9999',
  address: 'Rua 01, Nº01, Centro - Caxias-MA',
};

let settings = loadSettings();
let profileData = loadProfile();
let session = loadSession();
let hiddenValues = settings.hiddenValues;

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_SESSION));
  } catch {
    return null;
  }
}

function saveSession(user) {
  localStorage.setItem(STORAGE_SESSION, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(STORAGE_SESSION);
}

function loadSettings() {
  try {
    return { ...defaultSettings, ...JSON.parse(localStorage.getItem(STORAGE_SETTINGS)) };
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings() {
  localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(settings));
}

function loadProfile() {
  try {
    return { ...defaultProfile, ...JSON.parse(localStorage.getItem(STORAGE_PROFILE)) };
  } catch {
    return { ...defaultProfile };
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_PROFILE, JSON.stringify(profileData));
}

function maskValue(value) {
  return hiddenValues ? '******' : value;
}

function setActivePanel(panelId) {
  panels.forEach((panel) => panel.classList.toggle('active', panel.id === panelId));
  menuButtons.forEach((button) => button.classList.toggle('active', button.dataset.panel === panelId.replace('panel-', '')));
  settings.activePanel = panelId;
  saveSettings();
}

menuButtons.forEach((button) => {
  button.addEventListener('click', () => setActivePanel(`panel-${button.dataset.panel}`));
});

function showDashboard() {
  loginScreen.classList.add('hidden');
  dashboardShell.classList.remove('hidden');
  renderApp();
}

function showLogin() {
  loginScreen.classList.remove('hidden');
  dashboardShell.classList.add('hidden');
}

function renderApp() {
  renderCards();
  renderTransactions(recentTransactions, transactions.slice(0, 6));
  renderTransactions(statementTransactions, transactions);
  renderNotifications();
  renderProfile();
  renderChartData();
  updateVisibility();
  setActivePanel(settings.activePanel);
}

function renderCards() {
  homeCards.innerHTML = cards
    .map(
      (card) => `
        <article class="card small" style="background: ${card.theme}; color: ${card.text};">
          <div class="card-header">
            <h3>${card.title}</h3>
            <p>${card.number}</p>
          </div>
          <strong>${maskValue(card.amount)}</strong>
          <small>Limite: ${maskValue(card.limit)}</small>
          <div class="card-footer">
            <span>Utilização ${card.usage}%</span>
            <div class="progress-bar"><div class="progress" style="width:${card.usage}%; background:${card.text};"></div></div>
          </div>
        </article>
      `,
    )
    .join('');

  cardsPage.innerHTML = cardDetails
    .map(
      (card) => `
        <article class="card" style="background: ${card.color}; color: #ffffff;">
          <div class="card-header">
            <h3>${card.type}</h3>
            <p>${card.label}</p>
          </div>
          <p>${card.hideNumber ? '**** **** **** ****' : card.number}</p>
          <div class="card-footer">
            <span>Validade ${card.valid}</span>
            <span>CVV ${card.cvv}</span>
          </div>
          <div class="card-footer" style="margin-top: 16px;">
            <strong>${maskValue(card.available)}</strong>
            <span>${maskValue(card.limit)}</span>
          </div>
          <div class="button-row">
            <button type="button">Bloquear</button>
            <button type="button">Fatura</button>
          </div>
        </article>
      `,
    )
    .join('');
}

function renderTransactions(listElement, items) {
  listElement.innerHTML = items
    .map(
      (transaction) => `
        <li class="transaction-item">
          <div>
            <strong>${transaction.title}</strong>
            <small>${transaction.category} · ${transaction.card}</small>
          </div>
          <div>
            <small>${transaction.date}</small>
            <strong>${transaction.amount}</strong>
          </div>
        </li>
      `,
    )
    .join('');
}

function renderNotifications() {
  notificationList.innerHTML = notifications
    .map(
      (notification) => `
        <li class="notification-item ${notification.read ? 'notification-read' : ''}">
          <div>
            <strong>${notification.title}</strong>
            <small>${notification.message}</small>
          </div>
          <small>${notification.time}</small>
        </li>
      `,
    )
    .join('');
}

function renderProfile() {
  profileNameHeader.textContent = profileData.name;
  userNameHeader.textContent = profileData.name;
  profileName.value = profileData.name;
  profileEmail.value = profileData.email;
  profileCPF.value = profileData.cpf;
  profilePhone.value = profileData.phone;
  profileAddress.value = profileData.address;

  togglePurchaseAlerts.checked = settings.purchaseAlerts;
  toggleLimitAlerts.checked = settings.limitAlerts;
  togglePromotions.checked = settings.promotions;
  toggleDueReminders.checked = settings.dueReminders;
}

function renderChartData() {
  drawBarChart(spendingChartCanvas, spendingHistory);
  drawDoughnutChart(categoryChartCanvas, categorySpending);
}

function drawBarChart(canvas, data) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const padding = 44;
  const maxValue = Math.max(...data.map((item) => item.value)) * 1.1;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#f7fbff';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#d6e3f5';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let index = 0; index < 5; index += 1) {
    const y = padding + ((height - padding * 2) / 4) * index;
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
  }
  ctx.stroke();

  const step = (width - padding * 2) / data.length;
  const barWidth = step * 0.55;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '13px Inter, sans-serif';
  ctx.fillStyle = '#5b6d94';

  data.forEach((item, index) => {
    const x = padding + index * step + step / 2;
    const barHeight = ((item.value / maxValue) * (height - padding * 2));
    const top = height - padding - barHeight;

    ctx.fillStyle = index === data.length - 1 ? '#ff3b58' : '#1d6dff';
    ctx.fillRect(x - barWidth / 2, top, barWidth, barHeight);

    ctx.fillStyle = '#0f2147';
    ctx.fillText(item.label, x, height - padding / 2 + 8);
    ctx.fillText(
      item.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      x,
      top - 16,
    );
  });
}

function drawDoughnutChart(canvas, items) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.25;
  const total = items.reduce((sum, item) => sum + item.value, 0);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#f7fbff';
  ctx.fillRect(0, 0, width, height);

  let startAngle = -Math.PI / 2;
  items.forEach((item) => {
    const sliceAngle = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.fill();
    startAngle += sliceAngle;
  });

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fbff';
  ctx.fill();

  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillStyle = '#0f2147';
  ctx.textAlign = 'center';
  ctx.fillText('Gastos', centerX, centerY - 10);
  ctx.font = '14px Inter, sans-serif';
  ctx.fillText(total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }), centerX, centerY + 16);

  ctx.textAlign = 'left';
  ctx.font = '13px Inter, sans-serif';
  items.forEach((item, index) => {
    const legendX = width - 180;
    const legendY = 30 + index * 26;
    ctx.fillStyle = item.color;
    ctx.fillRect(legendX, legendY - 8, 14, 14);
    ctx.fillStyle = '#0f2147';
    ctx.fillText(`${item.label} (${((item.value / total) * 100).toFixed(0)}%)`, legendX + 22, legendY);
  });
}

function updateVisibility() {
  const text = hiddenValues ? '🙈' : '👁️';
  toggleVisibility.textContent = text;
  totalBalance.textContent = hiddenValues ? '******' : 'R$3.500,00';
  renderCards();
  settings.hiddenValues = hiddenValues;
  saveSettings();
}

function filterTransactions() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = transactions.filter((item) => {
    return (
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.card.toLowerCase().includes(query)
    );
  });
  renderTransactions(statementTransactions, filtered);
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  if (email === CREDENTIALS.email && password === CREDENTIALS.password) {
    saveSession({ email });
    session = { email };
    showDashboard();
    return;
  }

  alert('Usuário ou senha incorretos.');
});

logoutButton.addEventListener('click', () => {
  clearSession();
  session = null;
  showLogin();
});

toggleVisibility.addEventListener('click', () => {
  hiddenValues = !hiddenValues;
  updateVisibility();
});

searchInput.addEventListener('input', filterTransactions);
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  filterTransactions();
});

markNotificationsRead.addEventListener('click', () => {
  notifications.forEach((notification) => {
    notification.read = true;
  });
  renderNotifications();
});

profileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  profileData = {
    name: profileName.value,
    email: profileEmail.value,
    cpf: profileCPF.value,
    phone: profilePhone.value,
    address: profileAddress.value,
  };
  saveProfile();
  renderProfile();
  alert('Perfil atualizado com sucesso.');
});

[ togglePurchaseAlerts, toggleLimitAlerts, togglePromotions, toggleDueReminders ].forEach((checkbox) => {
  checkbox.addEventListener('change', () => {
    settings.purchaseAlerts = togglePurchaseAlerts.checked;
    settings.limitAlerts = toggleLimitAlerts.checked;
    settings.promotions = togglePromotions.checked;
    settings.dueReminders = toggleDueReminders.checked;
    saveSettings();
  });
});

function init() {
  if (session) {
    showDashboard();
  } else {
    showLogin();
  }
}

window.addEventListener('DOMContentLoaded', init);
