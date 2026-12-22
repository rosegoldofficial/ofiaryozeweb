import { defineMiddleware } from 'astro:middleware';

// Jednoliterowe słowa (a, i, o, u, w, z) nie zostają na końcu wiersza.
const pomijane = /(<(?:script|style|textarea|pre)\b[\s\S]*?<\/(?:script|style|textarea|pre)>|<!--[\s\S]*?-->|<[^>]+>)/;
const sklej = (tekst: string) => tekst.replace(/(?<![\p{L}\p{N}&;])([aiouwz])\s+(?=\S)/giu, '$1\u00a0');

export const onRequest = defineMiddleware(async (_, next) => {
  const odpowiedz = await next();
  if (!odpowiedz.headers.get('content-type')?.includes('text/html')) return odpowiedz;
  const html = (await odpowiedz.text()).split(pomijane).map((c) => (c.startsWith('<') ? c : sklej(c))).join('');
  return new Response(html, { status: odpowiedz.status, headers: odpowiedz.headers });
});
