aedData = {
  learners: [
    { id: 'l1', name: 'Amara Nkosi', grade: 'Grade 5', school: 'Cedar Grove Primary', route: 'R-01', guardian: 'Lerato Nkosi', phone: '+27 82 441 2088' },
    { id: 'l2', name: 'Ethan Jacobs', grade: 'Grade 7', school: 'Cedar Grove Primary', route: 'R-01', guardian: 'Tanya Jacobs', phone: '+27 72 305 9914' },
    { id: 'l3', name: 'Mia Dlamini', grade: 'Grade 3', school: 'Oakridge Academy', route: 'R-02', guardian: 'Sipho Dlamini', phone: '+27 83 901 4711' },
    { id: 'l4', name: 'Noah Petersen', grade: 'Grade 6', school: 'Oakridge Academy', route: 'R-02', guardian: 'Lena Petersen', phone: '+27 71 886 2073' },
    { id: 'l5', name: 'Zara Khumalo', grade: 'Grade 4', school: 'Westfield Preparatory', route: 'R-03', guardian: 'Nandi Khumalo', phone: '+27 82 665 1209' },
    { id: 'l6', name: 'Leo van der Merwe', grade: 'Grade 2', school: 'Westfield Preparatory', route: 'R-03', guardian: 'Carla van der Merwe', phone: '+27 72 540 1186' }
  ],
  routes: [
    { id: 'R-01', name: 'Rosebank & Parkview', driver: 'Sipho Mthembu', vehicle: 'Toyota Quantum · CA 451-228', time: '06:45', students: 12, status: 'On route' },
  ],
  drivers: [
    { name: 'Sipho Mthembu', phone: '+27 82 552 0184', route: 'R-01', vehicle: 'Toyota Quantum · CA 451-228', status: 'On route' },
    { name: 'Naledi Khumalo', phone: '+27 83 147 6032', route: 'R-02', vehicle: 'Mercedes Sprinter · CA 876-113', status: 'Boarding' },
    { name: 'David van Wyk', phone: '+27 72 605 3791', route: 'R-03', vehicle: 'Toyota Quantum · CA 302-649', status: 'Upcoming' }
  ],
  trips: [
    { route: 'R-01', name: 'Rosebank & Parkview', driver: 'Sipho Mthembu', time: '06:45', status: 'On route' },
    { route: 'R-02', name: 'Linden & Emmarentia', driver: 'Naledi Khumalo', time: '07:00', status: 'Boarding' },
    { route: 'R-03', name: 'Randburg Central', driver: 'David van Wyk', time: '07:15', status: 'Upcoming' }
  ]
};

// Storage logic - DatabaseService.js

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(seedData);
    const data = JSON.parse(stored);
    if (!data || !Array.isArray(data.learners) || !Array.isArray(data.routes) || !Array.isArray(data.drivers) || !Array.isArray(data.trips)) {
      throw new Error('Saved transport data is invalid.');
    }
    return { ...structuredClone(seedData), ...data };
  } catch (error) {
    console.error('Unable to load saved transport data.', error);
    showToast('Saved data could not be loaded. Showing sample data instead.');
    return structuredClone(seedData);
  }
}

let data = loadData();
let currentPage = 'overview';
let searchTerm = '';
let learnerFilter = 'all';
let toastTimer;

const pageContent = document.getElementById('page-content');
const toast = document.getElementById('toast');
const backdrop = document.getElementById('modal-backdrop');

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Unable to save transport data.', error);
    showToast('Could not save changes in this browser.');
    return false;
  }
}

// Helper
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase();
}

function activeCount() {
  return data.trips.filter(trip => trip.status === 'On route' || trip.status === 'Boarding').length;
}

function statusClass(status) {
  if (status === 'On route' || status === 'Boarding') return 'status-active';
  if (status === 'Upcoming') return 'status-upcoming';
  return 'status-complete';
}

function statusLabel(status) {
  if (status === 'Boarding') return 'Boarding';
  if (status === 'On route') return 'On route';
  if (status === 'Upcoming') return 'Upcoming';
  return 'Completed';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function pageHeading(title, description, actions = '') {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ''}</div>`;
}

function tripList(limit = data.trips.length) {
  return data.trips.slice(0, limit).map(trip => {
    const action = trip.status === 'Upcoming'
      ? `<button class="trip-action" data-trip-action="${escapeHtml(trip.route)}">Start trip →</button>`
      : trip.status === 'Completed'
        ? `<button class="trip-action" data-trip-action="${escapeHtml(trip.route)}">Reopen trip</button>`
        : `<button class="trip-action" data-trip-action="${escapeHtml(trip.route)}">Mark arrived</button>`;
    return `<div class="trip-row">
      <span class="route-symbol" aria-hidden="true">⌁</span>
      <div class="trip-info"><div class="trip-name">${escapeHtml(trip.name)}</div><div class="trip-meta">${escapeHtml(trip.route)} <span class="driver-dot"></span> ${escapeHtml(trip.driver)} <span class="driver-dot"></span> ${escapeHtml(trip.time)}</div></div>
      <div class="trip-trailing"><span class="status-pill ${statusClass(trip.status)}">${statusLabel(trip.status)}</span>${action}</div>
    </div>`;
  }).join('') || '<div class="empty-state">No trips have been added yet.</div>';
}

function learnerRows(learners, maxRows = learners.length) {
  const rows = learners.slice(0, maxRows);
  if (!rows.length) return '<tr><td colspan="5"><div class="empty-state">No learners match your search.</div></td></tr>';
  return rows.map((learner, index) => `<tr>
    <td><div class="learner-cell"><span class="learner-avatar avatar-${index % 4}">${escapeHtml(initials(learner.name))}</span><span><span class="learner-name">${escapeHtml(learner.name)}</span><span class="learner-grade">${escapeHtml(learner.grade)}</span></span></div></td>
    <td>${escapeHtml(learner.school)}</td><td><span class="route-tag">${escapeHtml(learner.route)}</span></td>
    <td>${escapeHtml(learner.guardian)}</td><td class="phone-muted">${escapeHtml(learner.phone)}</td>
  </tr>`).join('');
}

function learnerTable(learners, showToolbar = true, maxRows = learners.length) {
  return `<section class="panel table-panel">
    ${showToolbar ? `<div class="table-toolbar"><div class="table-toolbar-left"><label class="search-box"><input id="learner-search" type="search" placeholder="Search learners..." value="${escapeHtml(searchTerm)}" aria-label="Search learners"></label><select id="learner-filter" class="filter-select" aria-label="Filter learners by route"><option value="all">All routes</option>${data.routes.map(route => `<option value="${escapeHtml(route.id)}" ${learnerFilter === route.id ? 'selected' : ''}>${escapeHtml(route.id)} · ${escapeHtml(route.name)}</option>`).join('')}</select></div>${currentPage !== 'overview' ? '<button class="button button-primary" data-action="add-learner">＋ Add learner</button>' : ''}</div>` : ''}
    <div class="table-wrap"><table><thead><tr><th>LEARNER</th><th>SCHOOL</th><th>ROUTE</th><th>GUARDIAN</th><th>PHONE</th></tr></thead><tbody id="learner-table-body">${learnerRows(learners, maxRows)}</tbody></table></div>
    <div class="table-footer"><span>Showing <strong>${Math.min(maxRows, learners.length)}</strong> of <strong>${learners.length}</strong> learners</span><span>Contact details are for admin use</span></div>
  </section>`;
}

function schedulePanel() {
  return `<section class="panel schedule-panel">
    <div class="panel-header"><div><h2 class="panel-title">Today's schedule</h2><p class="panel-subtitle">Your next school runs</p></div><span class="status-pill status-active">Morning run</span></div>
    <div class="schedule-day"><strong>School drop-offs</strong><span>3 routes</span></div>
    <div class="schedule-row"><span class="schedule-time">06:45</span><div class="schedule-main"><strong>Rosebank &amp; Parkview</strong><small>12 learners · Sipho Mthembu</small></div></div>
    <div class="schedule-row"><span class="schedule-time">07:00</span><div class="schedule-main"><strong>Linden &amp; Emmarentia</strong><small>9 learners · Naledi Khumalo</small></div></div>
    <div class="schedule-row"><span class="schedule-time">07:15</span><div class="schedule-main"><strong>Randburg Central</strong><small>8 learners · David van Wyk</small></div></div>
    <div class="schedule-footer"><span aria-hidden="true">◷</span> Return runs begin from 13:30</div>
  </section>`;
}

function overviewPage() {
  const actions = `<span class="button period-button"><span class="calendar-icon" aria-hidden="true">▦</span> Today</span><button class="button button-primary" data-action="add-learner">＋ Add learner</button>`;
  return `${pageHeading('Good morning, Thandi <span aria-hidden="true">☀</span>', 'Here’s what’s happening with your scholar transport today.', actions)}
    <div class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span class="stat-label">Registered learners</span><span class="stat-icon tone-green">♙</span></div><div class="stat-value">${data.learners.length}</div><div class="stat-foot">Across <strong>${data.routes.length} active routes</strong></div></article>
      <article class="stat-card"><div class="stat-top"><span class="stat-label">Routes in progress</span><span class="stat-icon tone-amber">⌁</span></div><div class="stat-value">${activeCount()} <span style="font-size:13px;color:#9aa4a7;font-weight:500">/ ${data.trips.length}</span></div><div class="stat-foot"><strong>${activeCount() ? 'Morning runs underway' : 'No runs in progress'}</strong></div></article>
      <article class="stat-card"><div class="stat-top"><span class="stat-label">Drivers on duty</span><span class="stat-icon tone-blue">♧</span></div><div class="stat-value">${data.drivers.length}</div><div class="stat-foot">All assigned to a route</div></article>
      <article class="stat-card"><div class="stat-top"><span class="stat-label">School drop-offs</span><span class="stat-icon tone-purple">✓</span></div><div class="stat-value">${data.trips.filter(trip => trip.status === 'Completed').length}</div><div class="stat-foot">Updates are stored on this device</div></article>
    </div>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-header"><div><h2 class="panel-title">Trip activity</h2><p class="panel-subtitle">Manually record progress for each run</p></div><button class="text-link" data-page="routes">View all routes →</button></div><div class="trip-list">${tripList(3)}</div></section>
      ${schedulePanel()}
    </div>
    <section class="panel table-panel"><div class="panel-header"><div><h2 class="panel-title">Learner directory</h2><p class="panel-subtitle">Recently registered learners and their routes</p></div><button class="text-link" data-page="learners">View all learners →</button></div>${learnerTable(data.learners, false, 4)}</section>`;
}

function learnersPage() {
  const filtered = filterLearners();
  return `${pageHeading('Learners', 'Manage learner records and guardian contact details.', '<button class="button button-primary" data-action="add-learner">＋ Add learner</button>')}${learnerTable(filtered)}`;
}

function filterLearners() {
  const query = searchTerm.trim().toLowerCase();
  return data.learners.filter(learner => {
    const matchesRoute = learnerFilter === 'all' || learner.route === learnerFilter;
    const haystack = `${learner.name} ${learner.grade} ${learner.school} ${learner.route} ${learner.guardian} ${learner.phone}`.toLowerCase();
    return matchesRoute && haystack.includes(query);
  });
}

function routesPage() {
  const rows = data.routes.map(route => {
    const trip = data.trips.find(item => item.route === route.id);
    const status = trip ? trip.status : route.status;
    const count = data.learners.filter(learner => learner.route === route.id).length || route.students;
    return `<tr><td><span class="entity-name">${escapeHtml(route.name)}</span><span class="entity-sub">${escapeHtml(route.id)} · ${escapeHtml(route.time)} departure</span></td><td>${escapeHtml(route.driver)}</td><td>${escapeHtml(route.vehicle)}</td><td>${count} learners</td><td><span class="status-pill ${statusClass(status)}">${statusLabel(status)}</span></td></tr>`;
  }).join('');
  return `${pageHeading('Routes', 'Your school runs, drivers, and trip status for today.')}<div class="dashboard-grid"><section class="panel"><div class="panel-header"><div><h2 class="panel-title">Trip activity</h2><p class="panel-subtitle">Manually record progress for each run</p></div></div><div class="trip-list">${tripList()}</div></section>${schedulePanel()}</div><section class="panel table-panel"><div class="panel-header"><div><h2 class="panel-title">Route directory</h2><p class="panel-subtitle">Vehicle and driver assignments</p></div></div><div class="table-wrap"><table class="entity-table"><thead><tr><th>ROUTE</th><th>DRIVER</th><th>VEHICLE</th><th>LEARNERS</th><th>TRIP STATUS</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

function driversPage() {
  const rows = data.drivers.map((driver, index) => {
    const trip = data.trips.find(item => item.route === driver.route);
    const status = trip ? trip.status : 'Upcoming';
    return `<tr><td><span class="driver-initial">${escapeHtml(initials(driver.name))}</span><span class="entity-name">${escapeHtml(driver.name)}</span></td><td class="phone-muted">${escapeHtml(driver.phone)}</td><td><span class="route-tag">${escapeHtml(driver.route)}</span></td><td>${escapeHtml(driver.vehicle)}</td><td><span class="status-pill ${statusClass(status)}">${statusLabel(status)}</span></td></tr>`;
  }).join('');
  return `${pageHeading('Drivers', 'Your transport team and their assigned vehicles.', `<span class="status-pill status-active">${data.drivers.length} on today</span>`)}<section class="panel table-panel"><div class="panel-header"><div><h2 class="panel-title">Driver directory</h2><p class="panel-subtitle">Contact and route assignments</p></div></div><div class="table-wrap"><table class="entity-table"><thead><tr><th>DRIVER</th><th>PHONE</th><th>ROUTE</th><th>VEHICLE</th><th>TRIP STATUS</th></tr></thead><tbody>${rows}</tbody></table></div><div class="table-footer"><span>Showing <strong>${data.drivers.length}</strong> drivers</span><span>Driver records are sample data</span></div></section>`;
}

function renderPage() {
  const page = {
    overview: overviewPage,
    learners: learnersPage,
    routes: routesPage,
    drivers: driversPage
  }[currentPage] || overviewPage;
  pageContent.innerHTML = page();
  document.getElementById('breadcrumb-current').textContent = currentPage[0].toUpperCase() + currentPage.slice(1);
  document.getElementById('learner-nav-count').textContent = data.learners.length;
  document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.page === currentPage));
}

function openLearnerDialog() {
  const routeSelect = document.getElementById('learner-route');
  routeSelect.innerHTML = data.routes.map(route => `<option value="${escapeHtml(route.id)}">${escapeHtml(route.id)} · ${escapeHtml(route.name)}</option>`).join('');
  document.getElementById('form-error').textContent = '';
  document.getElementById('learner-form').reset();
  backdrop.hidden = false;
  document.querySelector('#learner-form input[name="name"]').focus();
}

function closeLearnerDialog() {
  backdrop.hidden = true;
}

function handleTripAction(routeId) {
  const trip = data.trips.find(item => item.route === routeId);
  if (!trip) return;
  trip.status = trip.status === 'Upcoming' ? 'On route' : trip.status === 'Completed' ? 'Upcoming' : 'Completed';
  const saved = persist();
  renderPage();
  if (saved) showToast(`${trip.name}: ${statusLabel(trip.status).toLowerCase()}.`);
}

document.getElementById('today-label').textContent = new Intl.DateTimeFormat('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date());
renderPage();

document.addEventListener('click', event => {
  const pageButton = event.target.closest('[data-page]');
  const actionButton = event.target.closest('[data-action]');
  const tripButton = event.target.closest('[data-trip-action]');

  if (pageButton) {
    currentPage = pageButton.dataset.page;
    searchTerm = '';
    learnerFilter = 'all';
    renderPage();
    document.getElementById('sidebar').classList.remove('open');
  }
  if (actionButton?.dataset.action === 'add-learner') openLearnerDialog();
  if (tripButton) handleTripAction(tripButton.dataset.tripAction);
});

document.addEventListener('input', event => {
  if (event.target.id === 'learner-search') {
    searchTerm = event.target.value;
    const filtered = filterLearners();
    const tableBody = document.getElementById('learner-table-body');
    if (tableBody) tableBody.innerHTML = learnerRows(filtered);
    const footer = document.querySelector('.table-footer');
    if (footer) footer.innerHTML = `<span>Showing <strong>${filtered.length}</strong> of <strong>${data.learners.length}</strong> learners</span><span>Contact details are for admin use</span>`;
  }
});

document.addEventListener('change', event => {
  if (event.target.id === 'learner-filter') {
    learnerFilter = event.target.value;
    const filtered = filterLearners();
    const tableBody = document.getElementById('learner-table-body');
    if (tableBody) tableBody.innerHTML = learnerRows(filtered);
    const footer = document.querySelector('.table-footer');
    if (footer) footer.innerHTML = `<span>Showing <strong>${filtered.length}</strong> of <strong>${data.learners.length}</strong> learners</span><span>Contact details are for admin use</span>`;
  }
});

document.getElementById('learner-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const learner = {
    id: `l-${Date.now()}`,
    name: String(form.get('name')).trim(),
    grade: String(form.get('grade')).trim(),
    school: String(form.get('school')).trim(),
    route: String(form.get('route')),
    guardian: String(form.get('guardian')).trim(),
    phone: String(form.get('phone')).trim()
  };
  if (Object.values(learner).some(value => !value)) {
    document.getElementById('form-error').textContent = 'Please complete every field before saving.';
    return;
  }
  data.learners.unshift(learner);
  const saved = persist();
  closeLearnerDialog();
  currentPage = 'learners';
  searchTerm = '';
  learnerFilter = 'all';
  renderPage();
  if (saved) showToast(`${learner.name} added to the learner directory.`);
});

document.getElementById('modal-close').addEventListener('click', closeLearnerDialog);
document.getElementById('cancel-add').addEventListener('click', closeLearnerDialog);
backdrop.addEventListener('click', event => {
  if (event.target === backdrop) closeLearnerDialog();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !backdrop.hidden) closeLearnerDialog();
});
document.getElementById('mobile-menu').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
