import { services } from './intake.mjs';

const find = id => document.getElementById(id);
const form = document.querySelector('form');
const questions = find('questions');
const details = find('details');
const industry = find('industry');
const service = find('service');
const postal = find('postal');
const status = find('status');
const submit = find('submit');
let pending = false;

industry.addEventListener('change', () => {
  const placeholder = new Option('Choose a service', '', true, true);
  placeholder.disabled = true;
  service.replaceChildren(placeholder, ...services[industry.value].map(value => new Option(value)));
  service.disabled = false;
});

function view(showDetails) {
  questions.disabled = questions.hidden = showDetails;
  details.disabled = details.hidden = !showDetails;
  status.textContent = '';
  (showDetails ? postal : industry).focus();
}
find('next').addEventListener('click', () => {
  if (industry.reportValidity() && service.reportValidity()) view(true);
});
find('back').addEventListener('click', () => view(false));

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending || details.hidden) return;
  pending = true;
  submit.disabled = find('back').disabled = true;
  status.textContent = 'Sending demo request…';
  try {
    const response = await fetch('/api/intake', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        industry: industry.value, service: service.value,
        postal: postal.value, advertising: find('advertising').checked,
      }),
    });
    if (!response.ok) throw new Error('Submission failed');
    const result = await response.json();
    status.textContent = result.measurement
      ? 'Demo request accepted. Optional measurement simulated.'
      : 'Demo request accepted.';
  } catch {
    status.textContent = 'We could not send your demo request. Your answers are saved in this form. Try again.';
  } finally {
    pending = false;
    submit.disabled = find('back').disabled = false;
  }
});
