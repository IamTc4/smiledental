/* ============================================
   DentAI — Dashboard JS
   Charts, Calendar, Data, Interactivity
   ============================================ */

(function() {
  'use strict';

  /* ─── Date Display ─── */
  const now = new Date();
  const dateEl = document.getElementById('dashDate');
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  }

  /* ─── Sidebar Mobile ─── */
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  sidebarToggle?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('visible');
  });
  sidebarOverlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('visible');
  });

  /* ─── Tab Navigation ─── */
  const tabLinks = document.querySelectorAll('.sidebar-link[data-tab]');
  const tabPanels = document.querySelectorAll('.dash-panel');
  const pageTitle = document.getElementById('pageTitle');
  const tabTitles = { overview:'Overview', calendar:'Calendar', patients:'Patients', leads:'AI Leads', analytics:'Analytics', reminders:'Reminders' };

  tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = link.dataset.tab;
      tabLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      tabPanels.forEach(p => p.classList.remove('active'));
      const panel = document.getElementById(`tab-${tab}`);
      if (panel) { panel.classList.add('active'); }
      if (pageTitle) pageTitle.textContent = tabTitles[tab] || tab;
      if (tab === 'calendar') renderFullCalendar();
      if (tab === 'analytics') renderAnalyticsCharts();
      if (window.innerWidth < 1024) {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('visible');
      }
    });
  });

  /* ─── Quick Add Modal ─── */
  const quickAddBtn = document.getElementById('quickAddBtn');
  const quickAddModal = document.getElementById('quickAddModal');
  const closeModal = document.getElementById('closeModal');
  const saveAppt = document.getElementById('saveAppt');

  quickAddBtn?.addEventListener('click', () => { quickAddModal.style.display = 'flex'; quickAddModal.classList.remove('hidden'); });
  closeModal?.addEventListener('click', () => { quickAddModal.style.display = 'none'; });
  quickAddModal?.addEventListener('click', (e) => { if (e.target === quickAddModal) quickAddModal.style.display = 'none'; });
  saveAppt?.addEventListener('click', () => {
    quickAddModal.style.display = 'none';
    showToast('success', 'Appointment Added', 'Walk-in appointment successfully scheduled. WhatsApp sent.');
  });

  /* ─── Today's Appointments Data ─── */
  const appointments = [
    { id:1, name:'Priya Menon', initials:'PM', treatment:'Root Canal (RCT)', time:'9:00 AM', type:'rct', status:'confirmed' },
    { id:2, name:'Rahul Deshmukh', initials:'RD', treatment:'Dental Implant Consult', time:'9:30 AM', type:'implant', status:'confirmed' },
    { id:3, name:'Aditya Shah', initials:'AS', treatment:'Teeth Whitening', time:'10:00 AM', type:'cosmetic', status:'completed' },
    { id:4, name:'Sneha Kulkarni', initials:'SK', treatment:'Pediatric Checkup', time:'10:30 AM', type:'pediatric', status:'confirmed' },
    { id:5, name:'Meera Joshi', initials:'MJ', treatment:'Invisalign Consult', time:'11:00 AM', type:'cosmetic', status:'confirmed' },
    { id:6, name:'Arjun Nair', initials:'AN', treatment:'General Checkup', time:'11:30 AM', type:'general', status:'no-show' },
    { id:7, name:'Kavya Reddy', initials:'KR', treatment:'Teeth Cleaning', time:'12:00 PM', type:'general', status:'completed' },
    { id:8, name:'Vikas Sharma', initials:'VS', treatment:'Root Canal (RCT)', time:'2:00 PM', type:'rct', status:'pending' },
    { id:9, name:'Ananya Iyer', initials:'AI', treatment:'Braces Adjustment', time:'2:30 PM', type:'cosmetic', status:'pending' },
    { id:10, name:'Dev Patel', initials:'DP', treatment:'Dental Implant', time:'3:00 PM', type:'implant', status:'pending' },
    { id:11, name:'Riya Kapoor', initials:'RK', treatment:'Emergency — Toothache', time:'3:30 PM', type:'rct', status:'confirmed' },
    { id:12, name:'Siddharth Rao', initials:'SR', treatment:'Teeth Whitening', time:'4:00 PM', type:'cosmetic', status:'pending' },
    { id:13, name:'Pooja Bhatia', initials:'PB', treatment:'Pediatric — Check', time:'5:00 PM', type:'pediatric', status:'pending' },
    { id:14, name:'Neeraj Gupta', initials:'NG', treatment:'General Checkup', time:'5:30 PM', type:'general', status:'pending' },
  ];

  function renderTodayAppointments() {
    const tbody = document.getElementById('todayAppointments');
    if (!tbody) return;
    tbody.innerHTML = '';
    appointments.forEach(appt => {
      const typeColors = { general:'#0891b2', rct:'#ef4444', cosmetic:'#a855f7', pediatric:'#22c55e', implant:'#f59e0b' };
      const color = typeColors[appt.type] || '#0891b2';
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div class="appt-cell-patient">
            <div class="appt-avatar">${appt.initials}</div>
            <div>
              <div class="appt-name">${appt.name}</div>
            </div>
          </div>
        </td>
        <td>
          <div class="appt-treatment">${appt.treatment}</div>
        </td>
        <td>
          <div class="appt-time-badge" style="background:${color}22;color:${color};font-family:var(--font-mono);font-size:.75rem;border-radius:6px;padding:3px 10px;font-weight:700">${appt.time}</div>
        </td>
        <td>
          <div class="appt-status ${appt.status}">${capitalize(appt.status.replace('-',' '))}</div>
        </td>
        <td>
          <div class="appt-actions">
            <button class="appt-action-btn" title="Edit"><span class="material-symbols-outlined" style="font-size:16px">edit</span></button>
            <button class="appt-action-btn" title="WhatsApp"><span class="material-symbols-outlined" style="font-size:16px">chat</span></button>
            <button class="appt-action-btn" title="Mark complete"><span class="material-symbols-outlined" style="font-size:16px">task_alt</span></button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

  /* ─── Mini Calendar ─── */
  let miniCalMonth = now.getMonth(), miniCalYear = now.getFullYear();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const apptDays = [2,5,6,8,9,10,12,13,15,16,18,19,20,22,23,24,26,27];

  function renderMiniCal() {
    const grid = document.getElementById('miniCalDays');
    const monthEl = document.getElementById('miniCalMonth');
    if (!grid || !monthEl) return;
    monthEl.textContent = `${monthNames[miniCalMonth]} ${miniCalYear}`;
    grid.innerHTML = '';
    ['S','M','T','W','T','F','S'].forEach(d => {
      const label = document.createElement('div');
      label.className = 'mini-cal-day-label';
      label.textContent = d;
      grid.appendChild(label);
    });
    const firstDay = new Date(miniCalYear, miniCalMonth, 1).getDay();
    const daysInMonth = new Date(miniCalYear, miniCalMonth + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) {
      const e = document.createElement('div'); e.className = 'mini-cal-day empty'; grid.appendChild(e);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const el = document.createElement('div');
      el.className = 'mini-cal-day';
      if (apptDays.includes(d)) el.classList.add('has-appt');
      if (d === now.getDate() && miniCalMonth === now.getMonth() && miniCalYear === now.getFullYear()) el.classList.add('today');
      el.textContent = d;
      el.addEventListener('click', () => {
        grid.querySelectorAll('.mini-cal-day').forEach(e => e.classList.remove('selected'));
        el.classList.add('selected');
      });
      grid.appendChild(el);
    }
  }

  document.getElementById('miniCalPrev')?.addEventListener('click', () => {
    miniCalMonth--; if (miniCalMonth < 0) { miniCalMonth = 11; miniCalYear--; } renderMiniCal();
  });
  document.getElementById('miniCalNext')?.addEventListener('click', () => {
    miniCalMonth++; if (miniCalMonth > 11) { miniCalMonth = 0; miniCalYear++; } renderMiniCal();
  });
  renderMiniCal();

  /* ─── Upcoming List ─── */
  function renderUpcomingList() {
    const list = document.getElementById('upcomingList');
    if (!list) return;
    const upcoming = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed').slice(0, 4);
    const colors = { general:'#0891b2', rct:'#ef4444', cosmetic:'#a855f7', pediatric:'#22c55e', implant:'#f59e0b' };
    list.innerHTML = upcoming.map(a => `
      <div class="upcoming-item">
        <div class="upcoming-time">${a.time}</div>
        <div class="upcoming-info">
          <div class="upcoming-name">${a.name}</div>
          <div class="upcoming-treatment">${a.treatment}</div>
        </div>
        <div class="upcoming-dot" style="background:${colors[a.type] || '#0891b2'}"></div>
      </div>
    `).join('');
  }
  renderUpcomingList();

  /* ─── Revenue Chart ─── */
  function renderRevenueChart() {
    const ctx = document.getElementById('revenueChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue (₹)',
          data: [280000, 310000, 295000, 340000, 380000, 420000],
          borderColor: '#0891b2',
          backgroundColor: 'rgba(8,145,178,0.08)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#0891b2',
          pointBorderColor: '#0f172a',
          pointBorderWidth: 2,
          pointRadius: 5,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1e293b', titleColor: '#fff', bodyColor: 'rgba(255,255,255,.7)', borderColor: 'rgba(255,255,255,.1)', borderWidth: 1, callbacks: { label: ctx => `  ₹${(ctx.parsed.y/1000).toFixed(0)}K` } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: 'rgba(255,255,255,.4)', font: { size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: 'rgba(255,255,255,.4)', font: { size: 11 }, callback: v => `₹${v/1000}K` } }
        }
      }
    });
  }

  /* ─── Treatment Mix Chart ─── */
  function renderTreatmentChart() {
    const ctx = document.getElementById('treatmentChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['General', 'RCT', 'Cosmetic', 'Implants', 'Pediatric', 'Ortho'],
        datasets: [{
          data: [28, 22, 18, 14, 12, 6],
          backgroundColor: ['#0891b2','#ef4444','#a855f7','#f59e0b','#22c55e','#06b6d4'],
          borderColor: '#0f172a',
          borderWidth: 2,
          hoverOffset: 6,
        }]
      },
      options: {
        responsive: true,
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,.6)', font: { size: 11 }, padding: 14, boxWidth: 10 } },
          tooltip: { backgroundColor: '#1e293b', titleColor: '#fff', bodyColor: 'rgba(255,255,255,.7)' }
        }
      }
    });
  }

  /* ─── Full Calendar ─── */
  function renderFullCalendar() {
    const grid = document.getElementById('fullCalGrid');
    if (!grid) return;
    const monthLabel = document.getElementById('fullCalMonth');
    const y = now.getFullYear(), m = now.getMonth();
    if (monthLabel) monthLabel.textContent = `${monthNames[m]} ${y}`;
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    grid.innerHTML = '';

    const calAppts = {
      2:[{t:'9:00 AM Priya M.',type:'rct'}],
      5:[{t:'10:00 AM Rahul D.',type:'implant'},{t:'2:00 PM Sneha K.',type:'pediatric'}],
      6:[{t:'9:30 AM Aditya S.',type:'cosmetic'}],
      8:[{t:'10:00 AM Meera J.',type:'cosmetic'},{t:'3:00 PM Vikas S.',type:'rct'}],
      9:[{t:'9:00 AM Kavya R.',type:'general'}],
      12:[{t:'11:00 AM Dev P.',type:'implant'}],
      13:[{t:'9:30 AM Ananya I.',type:'cosmetic'},{t:'2:00 PM Riya K.',type:'rct'}],
      15:[{t:'10:00 AM Neeraj G.',type:'general'},{t:'4:00 PM Pooja B.',type:'pediatric'}],
      16:[{t:'9:00 AM Siddharth R.',type:'cosmetic'}],
      18:[{t:'10:30 AM New Patient',type:'general'}],
      20:[{t:'2:00 PM Arjun N.',type:'general'},{t:'3:30 PM Walk-in',type:'rct'}],
    };

    for (let i = 0; i < firstDay; i++) {
      const cell = document.createElement('div');
      cell.className = 'cal-cell other-month';
      cell.innerHTML = `<div class="cal-cell-num">${new Date(y, m, -firstDay + i + 1).getDate()}</div>`;
      grid.appendChild(cell);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-cell';
      if (d === now.getDate()) cell.classList.add('today');
      let html = `<div class="cal-cell-num">${d}</div>`;
      if (calAppts[d]) {
        calAppts[d].forEach(a => {
          html += `<div class="cal-appt-block ${a.type}" title="${a.t}">${a.t}</div>`;
        });
      }
      cell.innerHTML = html;
      grid.appendChild(cell);
    }
    const remainder = (firstDay + daysInMonth) % 7;
    if (remainder > 0) {
      for (let i = 1; i <= 7 - remainder; i++) {
        const cell = document.createElement('div');
        cell.className = 'cal-cell other-month';
        cell.innerHTML = `<div class="cal-cell-num">${i}</div>`;
        grid.appendChild(cell);
      }
    }
  }

  /* ─── Patients Table ─── */
  function renderPatientsTable() {
    const tbody = document.getElementById('patientsTable');
    if (!tbody) return;
    const patients = [
      { name:'Priya Menon', initials:'PM', phone:'+91 98765 11111', last:'Jun 8, 2026', treatment:'Root Canal', balance:'₹0', status:'confirmed' },
      { name:'Rahul Deshmukh', initials:'RD', phone:'+91 87654 22222', last:'Jun 7, 2026', treatment:'Implant Consult', balance:'₹2,000', status:'pending' },
      { name:'Aditya Shah', initials:'AS', phone:'+91 76543 33333', last:'Jun 6, 2026', treatment:'Whitening', balance:'₹0', status:'completed' },
      { name:'Sneha Kulkarni', initials:'SK', phone:'+91 65432 44444', last:'Jun 5, 2026', treatment:'Pediatric', balance:'₹0', status:'confirmed' },
      { name:'Meera Joshi', initials:'MJ', phone:'+91 54321 55555', last:'Jun 4, 2026', treatment:'Invisalign', balance:'₹15,000', status:'pending' },
      { name:'Arjun Nair', initials:'AN', phone:'+91 43210 66666', last:'May 28, 2026', treatment:'Cleaning', balance:'₹0', status:'no-show' },
      { name:'Kavya Reddy', initials:'KR', phone:'+91 32109 77777', last:'Jun 3, 2026', treatment:'Cleaning', balance:'₹0', status:'completed' },
      { name:'Vikas Sharma', initials:'VS', phone:'+91 21098 88888', last:'May 30, 2026', treatment:'Root Canal', balance:'₹4,000', status:'pending' },
    ];
    patients.forEach(p => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="appt-avatar">${p.initials}</div>
            <div class="appt-name">${p.name}</div>
          </div>
        </td>
        <td><a href="tel:${p.phone}" style="color:rgba(255,255,255,.7);text-decoration:none">${p.phone}</a></td>
        <td>${p.last}</td>
        <td>${p.treatment}</td>
        <td style="color:${p.balance === '₹0' ? '#4ade80' : '#fbbf24'};font-weight:700">${p.balance}</td>
        <td><div class="appt-status ${p.status}">${capitalize(p.status.replace('-',' '))}</div></td>
        <td>
          <div class="appt-actions">
            <button class="appt-action-btn" title="View profile"><span class="material-symbols-outlined" style="font-size:16px">person</span></button>
            <button class="appt-action-btn" title="Book appointment"><span class="material-symbols-outlined" style="font-size:16px">calendar_add_on</span></button>
            <button class="appt-action-btn" title="WhatsApp"><span class="material-symbols-outlined" style="font-size:16px">chat</span></button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  /* ─── Leads ─── */
  function renderLeads() {
    const hotLeads = [
      { name:'Ankit Verma', query:'Wants to book RCT today, asked about slots', time:'10 min ago', source:'Chatbot', phone:'+91 93456 78901' },
      { name:'Roshni Iyer', query:'Inquired about Invisalign cost, ready to start', time:'32 min ago', source:'WhatsApp', phone:'+91 82345 67890' },
      { name:'Suresh Babu', query:'Emergency toothache, needs ASAP appointment', time:'1 hr ago', source:'Instagram', phone:'+91 71234 56789' },
    ];
    const warmLeads = [
      { name:'Deepika Nair', query:'Asked about teeth whitening price & packages', time:'2 hrs ago', source:'Chatbot', phone:'+91 60123 45678' },
      { name:'Manish Sharma', query:'Comparing implant costs, asked multiple questions', time:'4 hrs ago', source:'Website', phone:'+91 59012 34567' },
    ];
    const coldLeads = [
      { name:'Priti Gupta', query:'Asked general clinic hours & location', time:'Yesterday', source:'Google', phone:'+91 48901 23456' },
      { name:'Rohit Kumar', query:'Asked about pediatric dentistry for child', time:'Yesterday', source:'Chatbot', phone:'+91 37890 12345' },
    ];

    function createLeadCard(lead) {
      return `
        <div class="lead-card">
          <div class="lead-name">${lead.name}</div>
          <div class="lead-query">${lead.query}</div>
          <div class="lead-meta">
            <div class="lead-source">🤖 ${lead.source}</div>
            <div class="lead-time">${lead.time}</div>
          </div>
          <div class="lead-actions">
            <button class="lead-btn book" onclick="event.target.textContent='Booking...'">📅 Book</button>
            <button class="lead-btn call" onclick="window.open('tel:${lead.phone}')">📞 Call</button>
          </div>
        </div>
      `;
    }

    document.getElementById('hotLeads').innerHTML = hotLeads.map(createLeadCard).join('');
    document.getElementById('warmLeads').innerHTML = warmLeads.map(createLeadCard).join('');
    document.getElementById('coldLeads').innerHTML = coldLeads.map(createLeadCard).join('');
  }

  /* ─── Analytics Charts ─── */
  let analyticsRendered = false;
  function renderAnalyticsCharts() {
    if (analyticsRendered) return;
    analyticsRendered = true;

    // Revenue bar chart
    const revCtx = document.getElementById('analyticsRevChart')?.getContext('2d');
    if (revCtx) new Chart(revCtx, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{ label:'Revenue ₹', data:[280000,310000,295000,340000,380000,420000], backgroundColor:'rgba(8,145,178,0.7)', borderRadius:6, borderSkipped:false }]
      },
      options: { responsive:true, plugins:{ legend:{display:false}, tooltip:{backgroundColor:'#1e293b',callbacks:{label:c=>`₹${(c.parsed.y/1000).toFixed(0)}K`}} }, scales:{ x:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'rgba(255,255,255,.4)',font:{size:11}}}, y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'rgba(255,255,255,.4)',font:{size:11},callback:v=>`₹${v/1000}K`}} } }
    });

    // Traffic sources
    const trafficCtx = document.getElementById('trafficChart')?.getContext('2d');
    if (trafficCtx) new Chart(trafficCtx, {
      type: 'doughnut',
      data: { labels:['Organic Search','AI Referral','WhatsApp','Direct','Social'], datasets:[{ data:[38,27,18,11,6], backgroundColor:['#0891b2','#7c3aed','#25D366','#f59e0b','#ec4899'], borderColor:'#0f172a', borderWidth:2 }] },
      options: { responsive:true, cutout:'65%', plugins:{ legend:{position:'bottom',labels:{color:'rgba(255,255,255,.6)',font:{size:10},padding:10,boxWidth:10}}, tooltip:{backgroundColor:'#1e293b'} } }
    });

    // No-show rate
    const noShowCtx = document.getElementById('noShowChart')?.getContext('2d');
    if (noShowCtx) new Chart(noShowCtx, {
      type: 'line',
      data: { labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[{ label:'No-Show %', data:[14.2,12.8,11.4,9.6,8.1,6.2], borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.08)', borderWidth:2.5, fill:true, tension:0.4, pointBackgroundColor:'#f59e0b', pointBorderColor:'#0f172a', pointBorderWidth:2, pointRadius:4 }] },
      options: { responsive:true, plugins:{ legend:{display:false}, tooltip:{backgroundColor:'#1e293b',callbacks:{label:c=>`  ${c.parsed.y}%`}} }, scales:{ x:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'rgba(255,255,255,.4)',font:{size:11}}}, y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'rgba(255,255,255,.4)',font:{size:11},callback:v=>`${v}%`}} } }
    });
  }

  /* ─── Reminders ─── */
  function renderReminders() {
    const list = document.getElementById('reminderList');
    if (!list) return;
    const reminders = [
      { patient:'Priya Menon', detail:'Appointment tomorrow at 9:00 AM — Root Canal', type:'whatsapp', status:'sent' },
      { patient:'Rahul Deshmukh', detail:'Appointment tomorrow at 9:30 AM — Implant Consult', type:'whatsapp', status:'sent' },
      { patient:'Sneha Kulkarni', detail:'2-hr reminder: Appointment at 10:30 AM — Pediatric', type:'sms', status:'pending' },
      { patient:'Arjun Nair', detail:'No-show follow-up: "We missed you today, want to rebook?"', type:'whatsapp', status:'sent' },
      { patient:'Kavya Reddy', detail:'Post-visit: "How was your visit? Leave us a review! ⭐"', type:'whatsapp', status:'pending' },
      { patient:'Meera Joshi', detail:'6-month recall: "Time for your check-up! Book now"', type:'whatsapp', status:'pending' },
      { patient:'Vikas Sharma', detail:'Payment reminder: ₹4,000 balance due', type:'sms', status:'failed' },
      { patient:'Dev Patel', detail:'Appointment confirmation: Jun 15 at 3:00 PM — Implant', type:'whatsapp', status:'sent' },
    ];
    const typeIcons = { whatsapp:'whatsapp', sms:'sms', email:'email' };
    list.innerHTML = reminders.map(r => `
      <div class="reminder-item">
        <div class="reminder-type ${r.type}">
          <span class="material-symbols-outlined" style="font-size:18px">${r.type === 'whatsapp' ? 'chat' : r.type === 'sms' ? 'sms' : 'mail'}</span>
        </div>
        <div class="reminder-info">
          <div class="reminder-patient">${r.patient}</div>
          <div class="reminder-detail">${r.detail}</div>
        </div>
        <div class="reminder-status ${r.status}">${capitalize(r.status)}</div>
      </div>
    `).join('');
  }

  /* ─── Toast ─── */
  function showToast(type, title, desc) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success:'task_alt', info:'info', warning:'warning' };
    toast.innerHTML = `
      <div class="toast-icon"><span class="material-symbols-outlined">${icons[type] || 'info'}</span></div>
      <div class="toast-text">
        <div class="toast-title">${title}</div>
        <div class="toast-desc">${desc}</div>
      </div>
      <span class="material-symbols-outlined toast-close">close</span>
    `;
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  /* ─── Filter chips ─── */
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.closest('div').querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  /* ─── Chart view tabs ─── */
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('.chart-tabs').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  document.querySelectorAll('.cal-view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('.cal-view-tabs').querySelectorAll('.cal-view-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ─── Initialize all ─── */
  renderTodayAppointments();
  renderRevenueChart();
  renderTreatmentChart();
  renderLeads();
  renderReminders();
  renderPatientsTable();

  // Show welcome toast
  setTimeout(() => showToast('info', 'Good morning, Dr. Sharma! 👋', '14 appointments today. 7 new AI leads waiting.'), 1000);
  setTimeout(() => showToast('success', 'New Lead Captured! 🎯', 'Ankit Verma · Hot lead · Chatbot booking intent'), 3500);

})();
