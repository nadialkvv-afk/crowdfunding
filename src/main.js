// без импорта style.css — в CDN-режиме он не нужен

// мини-скрипт для мобильного меню
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('mobileMenu');

if (btn && menu) {
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
}
