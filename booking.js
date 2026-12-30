(() => {
  'use strict';
  const form = document.getElementById('bookingForm');
  if (!form) return;
  const status = document.getElementById('bookingStatus');
  const now = new Date();
  form.elements.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const wanted = new URLSearchParams(location.search).get('service');
  if ([...form.elements.service.options].some(o => o.value === wanted)) form.elements.service.value = wanted;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const text = ['Hello Masingita,', '', 'I would like to request a booking.', `Service: ${d.service}`, `Name: ${d.name}`, `Phone: ${d.phone}`, `Email: ${d.email || 'Not given'}`, `Location: ${d.location}`, `Date: ${d.date}`, `Time: ${d.time}`, `Details: ${d.details || 'None'}`].join('\n');
    const email = e.submitter && e.submitter.value === 'email';
    const url = email
      ? `mailto:info@masingita.co.za?subject=${encodeURIComponent('Booking request: ' + d.service)}&body=${encodeURIComponent(text)}`
      : `https://wa.me/27836934718?text=${encodeURIComponent(text)}`;
    const link = document.createElement('a');
    link.href = url; link.className = 'text-link';
    link.textContent = email ? 'open your email app' : 'open WhatsApp';
    if (!email) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    status.replaceChildren('Press Send to deliver your request. If nothing opened, ', link, '.');
    if (email) location.href = url; else window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
