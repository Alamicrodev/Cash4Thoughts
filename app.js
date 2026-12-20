const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const notice = document.querySelector('#notice');
function showNotice(message) {
  document.querySelector('#notice-text').textContent = message;
  notice.showModal();
}
document.querySelector('.login')?.addEventListener('click', () => {
  showNotice('Account login is coming soon. You can explore the dashboard as a guest.');
});
document.querySelectorAll('[data-notice]').forEach(button => {
  button.addEventListener('click', () => showNotice(button.dataset.notice));
});
notice?.addEventListener('click', event => {
  if (event.target === notice) notice.close();
});
