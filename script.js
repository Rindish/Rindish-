// Wait until page fully loads
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const main = document.getElementById('main-content');

  // Fade out effect
  loader.style.opacity = '1';
  let fadeInterval = setInterval(() => {
    if (loader.style.opacity > '0') {
      loader.style.opacity = (parseFloat(loader.style.opacity) - 0.05).toString();
    } else {
      clearInterval(fadeInterval);
      loader.style.display = 'none';
      main.classList.remove('hidden');
    }
  }, 50);

  // Set current year in footer
  const yearSpan = document.getElementById('year');
  yearSpan.textContent = new Date().getFullYear();
});
