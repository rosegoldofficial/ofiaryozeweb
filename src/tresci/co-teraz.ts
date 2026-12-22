// Teksty podstrony „Co możesz zrobić już teraz”.
export const zdjecia = [
  { rysunek: 'instalacja', tytul: 'Cała instalacja', opis: 'Stań tak, żeby było widać całość. Panele sfotografuj z ziemi.' },
  { rysunek: 'ekran', tytul: 'Ekran urządzenia', opis: 'Falownik albo sterownik pompy. Jeśli jest kod błędu, niech będzie czytelny.' },
  { rysunek: 'tabliczka', tytul: 'Tabliczka z numerem', opis: 'To naklejka z modelem i numerem seryjnym. Jeśli jej nie widać, pomiń to zdjęcie.' },
] as const;

export const papiery = [
  'Umowa i oferta',
  'Faktury i potwierdzenia przelewów',
  'Protokół odbioru, jeśli jest',
  'Wiadomości od firmy, także te automatyczne',
];

// {nazwa} to miejsce do uzupełnienia. Na stronie jest podświetlone, w skopiowanym tekście to „______ (nazwa)”.
export const wiadomosc = {
  temat: 'Instalacja nie działa, proszę o serwis',
  tresc: [
    'Dzień dobry,',
    'instalacja pod adresem {adres} nie działa od {data}. Objawy: {co się dzieje, kod błędu}.',
    'Proszę o termin serwisu do {data} i o odpowiedź mailem.',
    'W załączniku są zdjęcia.',
    '{imię i nazwisko}, numer umowy: {numer}',
  ],
};

export const kontakty = [
  { kiedy: 'poniedziałek, 10:15', jak: 'telefon', wynik: 'Obiecany kontakt' },
  { kiedy: 'wtorek, 14:40', jak: 'telefon', wynik: 'Bez odpowiedzi' },
  { kiedy: 'czwartek, 9:12', jak: 'e-mail', wynik: 'Odpowiedź automatyczna' },
];
