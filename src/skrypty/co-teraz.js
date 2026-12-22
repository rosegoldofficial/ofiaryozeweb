const przycisk = document.getElementById('kopiuj');
const stan = document.getElementById('kopiuj-stan');
przycisk.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(przycisk.dataset.tekst);
    stan.textContent = 'Skopiowane. Wklej do maila i uzupełnij puste miejsca.';
  } catch {
    stan.textContent = 'Nie udało się skopiować. Zaznacz tekst i skopiuj go ręcznie.';
  }
});
document.getElementById('drukuj').addEventListener('click', () => window.print());
