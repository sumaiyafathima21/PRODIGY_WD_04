// Mobile menu toggle
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Skill panels toggle
const skillBtns = document.querySelectorAll('.skill-btn');
const skillPanels = document.querySelectorAll('.skill-panel');
skillBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    skillPanels.forEach(panel => panel.classList.remove('active'));
    document.getElementById(btn.dataset.skill).classList.add('active');
  });
});
