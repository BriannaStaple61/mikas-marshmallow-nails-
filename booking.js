// Prototype only: no request is transmitted or saved.
const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const date = String(data.get('date'));
  const time = String(data.get('time'));
  const chosen = new Date(`${date}T12:00:00`);
  const day = chosen.getDay();
  const minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const weekend = day === 0 || day === 6;
  const start = weekend ? 11 * 60 : 10 * 60;
  const end = weekend ? 14 * 60 : 22 * 60;
  const today = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
  if (date < today) { result.textContent = 'Please choose today or a future date.'; return; }
  const service = services.find((item) => item.name === data.get('service'));
  if (!service) { result.textContent = 'Please select a service.'; return; }
  if (minutes < start || minutes + service.minutes > end) { result.textContent = 'Please choose a time that allows the full service to finish during studio hours: weekdays 10 AM–10 PM or weekends 11 AM–2 PM Eastern.'; return; }
  const deposit = (service.price / 2).toFixed(2);
  result.textContent = `Preview for ${data.get('name')}: ${service.name} ($${service.price}, ${service.minutes} minutes) on ${date} at ${time} Eastern. Planned online deposit: $${deposit}; remaining in person: $${deposit}. This is only a preview: nothing was sent, saved, or booked. Availability has not been checked.`;
});
