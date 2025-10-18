// تأثير عند النقر على الأزرار
const buttons = document.querySelectorAll('.link-button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    button.style.transform = 'scale(0.9)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  });
});

// وميض ذهبي للشعار كل فترة
setInterval(() => {
  const logo = document.querySelector('.logo-circle');
  if (logo) {
    logo.style.boxShadow = '0 0 40px rgba(212,175,55,0.9)';
    setTimeout(() => {
      logo.style.boxShadow = '0 0 25px rgba(212,175,55,0.4)';
    }, 500);
  }
}, 3000);
