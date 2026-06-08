/* ============================================
   DentAI — Booking JS
   Smart multi-step booking logic
   ============================================ */

(function() {
  'use strict';

  const state = {
    service: null, serviceDuration: null, servicePrice: null,
    doctor: 'Dr. Priya Sharma',
    date: null, dateLabel: null,
    time: null,
    step: 1,
  };

  /* ── Step navigation ── */
  function goToStep(n) {
    for (let i = 1; i <= 4; i++) {
      const panel = document.getElementById(`panel-${i}`);
      const stepEl = document.getElementById(`step-${i}`);
      const circle = document.getElementById(`circle-${i}`);
      if (!panel) continue;
      panel.classList.toggle('active', i === n);
      stepEl.classList.remove('active', 'done');
      if (i < n) { stepEl.classList.add('done'); circle.innerHTML = '✓'; }
      else if (i === n) { stepEl.classList.add('active'); circle.textContent = i; }
      else { circle.textContent = i === 4 ? '✓' : i; }
    }
    state.step = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── Service selection ── */
  document.querySelectorAll('.service-pick-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.service-pick-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.service = card.dataset.service;
      state.serviceDuration = card.dataset.duration;
      state.servicePrice = card.dataset.price;
      document.getElementById('toStep2').disabled = false;
      updateSummary();
    });
  });

  document.getElementById('toStep2')?.addEventListener('click', () => {
    if (!state.service) return;
    goToStep(2);
    renderCalendar();
  });

  document.getElementById('backTo1')?.addEventListener('click', () => goToStep(1));

  /* ── Doctor selection ── */
  document.querySelectorAll('.doctor-pick-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.doctor-pick-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.doctor = card.dataset.doctor;
      updateSummary();
    });
  });

  /* ── Calendar ── */
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // Days with available slots (simulated)
  const slotsAvailable = [1,2,3,5,6,7,8,9,10,12,13,14,15,16,18,19,20,21,22,24,25,26,27,28];

  function renderCalendar() {
    const el = document.getElementById('calDays');
    const monthLabel = document.getElementById('calMonth');
    if (!el) return;
    monthLabel.textContent = `${monthNames[calMonth]} ${calYear}`;
    el.innerHTML = '';
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'bc-day empty';
      el.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dayEl = document.createElement('div');
      const dateObj = new Date(calYear, calMonth, d);
      const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isSunday = dateObj.getDay() === 0;
      const isToday = dateObj.toDateString() === today.toDateString();
      const hasSlots = slotsAvailable.includes(d) && !isPast && !isSunday;
      dayEl.className = 'bc-day';
      if (isPast || isSunday) dayEl.classList.add('past');
      else if (hasSlots) dayEl.classList.add('has-slots');
      if (isToday) dayEl.classList.add('today');
      if (state.date && state.date === `${calYear}-${calMonth}-${d}`) dayEl.classList.add('selected');
      dayEl.textContent = d;
      if (!isPast && !isSunday && hasSlots) {
        dayEl.addEventListener('click', () => selectDate(d, dateObj));
      }
      el.appendChild(dayEl);
    }
  }

  function selectDate(d, dateObj) {
    document.querySelectorAll('.bc-day').forEach(el => el.classList.remove('selected'));
    event.target.classList.add('selected');
    state.date = `${calYear}-${calMonth}-${d}`;
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    state.dateLabel = dateObj.toLocaleDateString('en-IN', options);
    document.getElementById('selectedDateLabel').textContent = state.dateLabel;
    renderSlots(d);
    document.getElementById('slotsSection').style.display = 'block';
    document.getElementById('toStep3').disabled = true;
    state.time = null;
    updateSummary();
  }

  document.getElementById('calPrev')?.addEventListener('click', () => {
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar();
  });
  document.getElementById('calNext')?.addEventListener('click', () => {
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar();
  });

  /* ── Time slots ── */
  const slotsByDay = {
    1: ['9:00 AM','9:30 AM','10:30 AM','11:00 AM','2:00 PM','3:30 PM','5:00 PM'],
    2: ['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:30 PM','4:00 PM','6:00 PM'],
    3: ['9:30 AM','10:00 AM','11:30 AM','2:00 PM','3:00 PM','5:30 PM'],
    5: ['9:00 AM','10:30 AM','12:00 PM','2:00 PM','3:30 PM','5:00 PM','6:30 PM'],
    6: ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','4:00 PM','5:30 PM'],
    7: ['9:00 AM','9:30 AM','11:00 AM','11:30 AM','2:00 PM','3:00 PM','5:00 PM'],
    8: ['10:00 AM','11:30 AM','12:00 PM','2:30 PM','4:30 PM','6:00 PM'],
    9: ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','3:30 PM','5:00 PM','6:30 PM'],
    10: ['9:30 AM','10:30 AM','11:30 AM','2:00 PM','3:00 PM','5:30 PM'],
    12: ['9:00 AM','9:30 AM','10:30 AM','11:00 AM','2:00 PM','3:30 PM','5:00 PM'],
    13: ['9:00 AM','10:00 AM','11:00 AM','2:30 PM','4:00 PM','5:30 PM'],
    14: ['9:30 AM','10:00 AM','11:30 AM','12:00 PM','2:00 PM','3:30 PM','6:00 PM'],
    15: ['9:00 AM','10:30 AM','11:00 AM','2:00 PM','3:00 PM','5:00 PM','6:30 PM'],
    16: ['9:00 AM','10:00 AM','11:30 AM','2:30 PM','4:00 PM','5:30 PM'],
    18: ['9:00 AM','9:30 AM','10:30 AM','11:00 AM','2:00 PM','3:30 PM','5:00 PM'],
    19: ['10:00 AM','11:00 AM','12:00 PM','2:00 PM','4:30 PM','6:00 PM'],
    20: ['9:30 AM','10:30 AM','11:30 AM','2:00 PM','3:00 PM','5:30 PM'],
    21: ['9:00 AM','10:00 AM','11:00 AM','2:30 PM','4:00 PM','5:30 PM'],
    22: ['9:00 AM','9:30 AM','10:30 AM','2:00 PM','3:30 PM','5:00 PM'],
    24: ['9:00 AM','10:00 AM','11:30 AM','2:00 PM','3:00 PM','6:00 PM'],
    25: ['9:30 AM','10:30 AM','11:00 AM','12:00 PM','2:30 PM','4:30 PM','6:30 PM'],
    26: ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','3:30 PM','5:30 PM'],
    27: ['9:00 AM','9:30 AM','10:30 AM','11:30 AM','2:00 PM','4:00 PM','5:00 PM'],
    28: ['10:00 AM','11:00 AM','12:00 PM','2:30 PM','3:30 PM','6:00 PM'],
  };
  const bookedSlots = ['10:30 AM','2:30 PM']; // simulated booked

  function renderSlots(day) {
    const grid = document.getElementById('slotsGrid');
    if (!grid) return;
    const slots = slotsByDay[day] || ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','3:30 PM','5:00 PM'];
    grid.innerHTML = '';
    slots.forEach(time => {
      const booked = bookedSlots.includes(time);
      const slot = document.createElement('div');
      slot.className = 'time-slot' + (booked ? ' booked' : '');
      slot.innerHTML = `${time}<small>${booked ? 'Booked' : 'Available'}</small>`;
      if (!booked) {
        slot.addEventListener('click', () => {
          document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
          slot.classList.add('selected');
          state.time = time;
          document.getElementById('toStep3').disabled = false;
          updateSummary();
        });
      }
      grid.appendChild(slot);
    });
  }

  document.getElementById('toStep3')?.addEventListener('click', () => {
    if (!state.time) return;
    goToStep(3);
  });

  document.getElementById('backTo2')?.addEventListener('click', () => goToStep(2));

  /* ── Pay deposit mock ── */
  document.getElementById('payDepositBtn')?.addEventListener('click', () => {
    const btn = document.getElementById('payDepositBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:16px;animation:spin 1s linear infinite">progress_activity</span> Processing...';
    setTimeout(() => {
      btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:16px">check_circle</span> ₹200 Paid! Slot Secured ✓';
      btn.style.background = 'var(--success)';
    }, 1800);
  });

  /* ── Form submit ── */
  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('patientName').value;
    const phone = document.getElementById('patientPhone').value;
    if (!name || !phone) return;

    // Fill confirmation
    document.getElementById('confName').textContent = name;
    document.getElementById('confService').textContent = state.service;
    document.getElementById('confDoctor').textContent = state.doctor;
    document.getElementById('confDateTime').textContent = `${state.dateLabel} at ${state.time}`;

    // WhatsApp message preview
    document.getElementById('waMessagePreview').innerHTML = `
      ✅ <strong>Appointment Confirmed!</strong><br><br>
      📛 Name: ${name}<br>
      🦷 Service: ${state.service}<br>
      👨‍⚕️ Doctor: ${state.doctor}<br>
      📅 Date & Time: ${state.dateLabel} at ${state.time}<br>
      📍 Lumina Dental, Linking Rd, Bandra West, Mumbai<br>
      📞 +91 98765 43210<br><br>
      Please arrive 5 minutes early. Reply CANCEL to cancel (2+ hours notice required).<br><br>
      <em>DentAI — Lumina Dental Clinic</em>
      <div class="wa-time">Delivered ✓✓</div>
    `;

    goToStep(4);
  });

  /* ── Summary update ── */
  function updateSummary() {
    const sumService = document.getElementById('sumService');
    const sumDoctor = document.getElementById('sumDoctor');
    const sumDateTime = document.getElementById('sumDateTime');
    const sumDuration = document.getElementById('sumDuration');
    const sumPrice = document.getElementById('sumPrice');

    if (sumService) sumService.innerHTML = state.service ? `<span style="color:var(--secondary)">${state.service}</span>` : '<span class="summary-empty">Not selected</span>';
    if (sumDoctor) sumDoctor.textContent = state.doctor;
    if (sumDateTime) sumDateTime.innerHTML = state.time ? `<span style="color:var(--secondary)">${state.dateLabel?.split(',').slice(-2).join(',').trim()}<br>${state.time}</span>` : '<span class="summary-empty">Not selected</span>';
    if (sumDuration) sumDuration.innerHTML = state.serviceDuration ? `<span style="color:var(--secondary)">${state.serviceDuration}</span>` : '<span class="summary-empty">—</span>';
    if (sumPrice) sumPrice.innerHTML = state.servicePrice ? `<span style="color:var(--primary);font-weight:800">${state.servicePrice}</span>` : '<span class="summary-empty">—</span>';
  }

  // Initialize
  updateSummary();

})();
