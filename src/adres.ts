/** Adres wewnątrz strony ze ścieżką bazową, np. adres('dziekujemy/'). */
export const adres = (sciezka = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + sciezka.replace(/^\//, '');
