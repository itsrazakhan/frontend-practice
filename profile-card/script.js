const btn = document.querySelector('.btn');
const email = "itsrazakhan123@gmail.com";

btn.addEventListener('click', () => {
  window.location.href = `mailto:${email}`;
});