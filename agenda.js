// Agenda: build day columns + hour rows, handle booking clicks
(function initAgenda(){
  const grid = document.getElementById('agenda-grid');
  if (!grid) return;

  const HOURS = ['8:00 am', '10:00 am', '12:00 m', '2:00 pm', '4:00 pm', '6:00 pm'];
  const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  const today = new Date();
  const days = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    let label;
    if (i === 0) label = 'Hoy';
    else if (i === 1) label = 'Mañana';
    else label = DAY_NAMES[d.getDay()].slice(0, 3);
    days.push({
      label,
      dateText: `${d.getDate()} ${MONTHS[d.getMonth()]}`,
      fullText: `${DAY_NAMES[d.getDay()]} ${d.getDate()} de ${MONTHS[d.getMonth()]}`
    });
  }

  // Header row: corner + 4 day headers
  grid.insertAdjacentHTML('beforeend', '<div></div>' + days.map(d =>
    `<div class="agenda-day-head"><span class="day-name">${d.label}</span><span class="day-date">${d.dateText}</span></div>`
  ).join(''));

  // Hour rows
  HOURS.forEach(hora => {
    grid.insertAdjacentHTML('beforeend', `<div class="agenda-hour-label">${hora}</div>`);
    days.forEach(d => {
      grid.insertAdjacentHTML('beforeend',
        `<div><button type="button" class="agenda-slot" data-hora="${hora}" data-dia="${d.fullText}">${hora}</button></div>`
      );
    });
  });

  grid.querySelectorAll('.agenda-slot').forEach(btn => {
    btn.addEventListener('click', function(){
      if (this.classList.contains('reservado')) return;
      const hora = this.dataset.hora;
      const dia = this.dataset.dia;
      this.classList.add('reservado');
      this.disabled = true;
      this.textContent = 'Reservado';
      alert(`Has reservado un espacio el ${dia} a las ${hora} con la Dra. Andrea Rojas Gómez.\n\nTe contactaremos por WhatsApp para confirmar tu cita.`);
      const msg = encodeURIComponent(`Hola, quiero confirmar mi cita con la Dra. Andrea Rojas Gómez el ${dia} a las ${hora}.`);
      window.open(`https://wa.me/573132968101?text=${msg}`, '_blank');
    });
  });
})();
