document.querySelectorAll('.dinner-tabs a').forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.dinner-tabs a').forEach(a => a.classList.remove('active'));
    document.querySelectorAll('.dinner-course').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const target = document.querySelector(tab.getAttribute('href'));
    target.classList.add('active');
  });
});
