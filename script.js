const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello A2AccuTrust Solutions,',
    '',
    'I would like to make an enquiry.',
    `Name: ${data.get('name')}`,
    `Mobile: ${data.get('phone')}`,
    `Service: ${data.get('service')}`,
    `Message: ${data.get('message') || 'Not provided'}`
  ].join('\n');
  window.open(`https://wa.me/919292221243?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
