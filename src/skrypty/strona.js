// Makieta: ten plik niczego nie wysyła i nie zapisuje, także w localStorage.
(() => {
  const form = document.getElementById('zgloszenie');
  if (!form) return;
  const $ = (id) => document.getElementById(id);

  // Wybór problemu przechodzi do podsumowania w formularzu.
  const pola = [...document.querySelectorAll('.wybor-lista input')];
  const lista = $('wybrane');
  const paragon = document.querySelector('.paragon ul');
  const ptaszek = $('ikona-ptaszek').content;

  function pokazWybor() {
    const wybrane = pola.filter((p) => p.checked);
    const wiersz = (p, ...przed) => {
      const li = document.createElement('li');
      const tekst = document.createElement('span');
      tekst.textContent = p.parentElement.textContent.trim();
      li.append(...przed, tekst);
      return li;
    };
    lista.replaceChildren(...wybrane.map((p) => wiersz(p, ptaszek.cloneNode(true))));
    lista.hidden = !wybrane.length;
    // Paragon obok odpowiedzi pokazuje to samo.
    paragon.replaceChildren(...wybrane.map((p) => wiersz(p)));
    paragon.hidden = !wybrane.length;
    document.querySelector('.paragon-pusty').hidden = wybrane.length > 0;
    $('nic-wybrane').hidden = wybrane.length > 0;
    $('ile-wybranych').textContent = wybrane.length ? `Zaznaczone: ${wybrane.length}. Znajdziesz je w formularzu.` : '';
  }
  pola.forEach((p) => p.addEventListener('change', pokazWybor));
  // Przeglądarka może przywrócić zaznaczenia po powrocie na stronę.
  window.addEventListener('pageshow', pokazWybor);

  // Sprawdzanie pól. Każda funkcja zwraca treść błędu albo pusty tekst.
  const wartosc = (id) => $(id).value.trim();
  const telefon = () => {
    const v = wartosc('telefon');
    if (!v) return '';
    const zagraniczny = /^(\+|00)(?!\s*48)/.test(v);
    const cyfry = v.replace(/\D/g, '');
    if (zagraniczny) return cyfry.length < 9 || cyfry.length > 17 ? 'Ten numer ma za mało albo za dużo cyfr. Sprawdź go jeszcze raz.' : '';
    const numer = /^(\+|00)/.test(v) || (cyfry.length === 11 && cyfry.startsWith('48')) ? cyfry.replace(/^(00)?48/, '') : cyfry;
    if (numer.length < 9) return 'Numer jest za krótki. Wpisz 9 cyfr.';
    if (numer.length > 9) return 'Numer jest za długi. Wpisz 9 cyfr.';
    return '';
  };
  const email = () => {
    const v = wartosc('email');
    if (!v) return '';
    if (!v.includes('@')) return 'W adresie brakuje znaku @.';
    return /^[^\s@]+@[^\s@.,;]+(\.[^\s@.,;]+)+$/.test(v) ? '' : 'Adres jest niepełny. Sprawdź, co stoi przed i po znaku @.';
  };
  const sprawdz = {
    opis: () => (wartosc('opis') ? '' : 'Opisz sprawę choć jednym zdaniem.'),
    osoba: () => (wartosc('osoba') ? '' : 'Wpisz imię i nazwisko.'),
    telefon,
    email,
  };
  const brakKontaktu = () => !wartosc('telefon') && !wartosc('email');

  function pokazBlad(id, tekst) {
    const blad = $(`${id}-blad`);
    blad.querySelector('span').textContent = tekst;
    blad.hidden = !tekst;
  }
  function oznacz(id, zle) {
    $(id).classList.toggle('zle', zle);
    if (zle) $(id).setAttribute('aria-invalid', 'true');
    else $(id).removeAttribute('aria-invalid');
  }
  function pokaz(id) {
    const tekst = sprawdz[id]();
    pokazBlad(id, tekst);
    // Przy braku kontaktu oba pola zostają oznaczone, dopóki nie zniknie wspólny komunikat.
    const brak = ['telefon', 'email'].includes(id) && !$('kontakt-blad').hidden;
    oznacz(id, Boolean(tekst) || brak);
    return !tekst;
  }
  function pokazKontakt() {
    const brak = brakKontaktu();
    pokazBlad('kontakt', brak ? 'Podaj telefon albo e-mail, żeby można było odpowiedzieć.' : '');
    if (brak) ['telefon', 'email'].forEach((id) => oznacz(id, true));
    return !brak;
  }

  // Błąd pod polem przesuwa przycisk. Pokazany w trakcie kliknięcia sprawiłby, że kliknięcie trafi obok.
  let wcisniety = false;
  document.addEventListener('mousedown', () => { wcisniety = true; }, true);
  document.addEventListener('mouseup', () => { wcisniety = false; }, true);
  const poKliknieciu = (f) => {
    if (wcisniety) document.addEventListener('mouseup', () => setTimeout(f), { once: true });
    else f();
  };

  Object.keys(sprawdz).forEach((id) => {
    let ruszone = false;
    $(id).addEventListener('input', () => {
      ruszone = true;
      // Poprawione pole od razu przestaje być czerwone.
      if ($(id).classList.contains('zle') && !sprawdz[id]()) pokaz(id);
      if (!$('kontakt-blad').hidden && !brakKontaktu()) {
        pokazBlad('kontakt', '');
        ['telefon', 'email'].forEach(pokaz);
      }
      if (!form.querySelector('.zle')) $('blad-formularza').hidden = true;
    });
    // Samo przejście klawiszem Tab przez puste pole nie jest błędem.
    $(id).addEventListener('blur', () => { if (ruszone) poKliknieciu(() => pokaz(id)); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const wyniki = Object.keys(sprawdz).map(pokaz);
    const dobrze = pokazKontakt() && wyniki.every(Boolean);
    $('blad-formularza').hidden = dobrze;
    if (dobrze) window.location.href = form.dataset.dalej;
    else form.querySelector('.zle').focus();
  });

  // Pliki: pokazujemy tylko nazwy.
  const wejscie = $('pliki');
  const nazwy = $('lista-plikow');
  let pliki = [];
  function pokazPliki() {
    nazwy.replaceChildren(...pliki.map((nazwa, i) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = nazwa;
      const usun = document.createElement('button');
      usun.type = 'button';
      usun.className = 'link usun';
      usun.textContent = 'Usuń';
      usun.setAttribute('aria-label', `Usuń plik ${nazwa}`);
      usun.addEventListener('click', () => {
        pliki.splice(i, 1);
        pokazPliki();
        (nazwy.querySelectorAll('button')[Math.min(i, pliki.length - 1)] || wejscie).focus();
      });
      li.append(span, usun);
      return li;
    }));
    nazwy.hidden = !pliki.length;
    $('stan-plikow').textContent = pliki.length ? `Dodane pliki: ${pliki.length}. Po powrocie na tę stronę dodaj je jeszcze raz.` : '';
  }
  wejscie.addEventListener('change', () => {
    pliki = [...new Set([...pliki, ...[...wejscie.files].map((p) => p.name)])];
    wejscie.value = '';
    pokazPliki();
  });
})();
