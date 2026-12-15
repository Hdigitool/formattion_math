// Code d'accès vérifié par le serveur Vercel (Routing Middleware), avant d'envoyer quoi que ce soit
// (2026-12-15, demande de Houssam). Sans le code, le serveur ne renvoie que la page de code :
// ni le HTML, ni le JavaScript, ni les PDF. Session : cookie HttpOnly signé, 12 h.
// Clé de signature : variable EDL_SECRET si elle existe, sinon dérivée de l'empreinte (qui reste ici, sur le serveur).

const HASH = 'be0651b746f0b12cdc5222b2567afeacc119acbfcaae5b2fc7cde0f2b1b4b7b7'; // SHA-256 du code d'accès
const COOKIE = 'hd_acces';
const DUREE_S = 12 * 3600;
const LIBRES = new Set(['/favicon.ico']);
const PREFIXES_LIBRES = [];

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
const sha256 = async (t: string) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));

async function signer(texte: string): Promise<string> {
  const secret = (globalThis as any).process?.env?.EDL_SECRET || 'hd-session|' + HASH;
  const cle = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', cle, enc.encode(texte)));
}

// comparaison à durée constante de deux chaînes hexadécimales de même longueur
function egal(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function lireCookie(req: Request): string {
  const c = req.headers.get('cookie') || '';
  const m = c.split(/;\s*/).find((x) => x.startsWith(COOKIE + '='));
  return m ? decodeURIComponent(m.slice(COOKIE.length + 1)) : '';
}

async function connecte(req: Request): Promise<boolean> {
  const [exp, sig] = lireCookie(req).split('.');
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now() / 1000) return false;
  return egal(sig, await signer(exp));
}

// adresse de retour après le code : seulement un chemin de ce site
function retour(v: unknown): string {
  const s = typeof v === 'string' ? v : '/';
  return s.startsWith('/') && !s.startsWith('//') && !s.startsWith('/\\') ? s : '/';
}

const ENTETES = {
  'Cache-Control': 'no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

const echap = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

function pageCode(suivant: string, erreur: boolean): Response {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Formation Math — code d'accès</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#14213d;font-family:system-ui,-apple-system,Segoe UI,sans-serif}
form{background:#fff;padding:28px 32px;border-radius:12px;min-width:280px;text-align:center}
h1{margin:0 0 6px;color:#14213d;font-size:1.5rem}p{margin:0 0 16px;color:#555}
input{font-size:20px;padding:8px;width:160px;text-align:center;border:2px solid #14213d;border-radius:8px}
button{margin-top:14px;padding:8px 22px;font-size:16px;background:#fca311;border:0;border-radius:8px;cursor:pointer;color:#14213d;font-weight:600}
.err{color:#c0392b;min-height:1.2em;margin:10px 0 0}
</style></head><body>
<form method="post" action="/__acces">
<h1>Formation Math</h1>
<p><label for="code">Entre le code d'accès</label></p>
<input id="code" name="code" type="password" inputmode="numeric" autocomplete="off" required autofocus>
<input type="hidden" name="suivant" value="${echap(suivant)}">
<div><button type="submit">Entrer</button></div>
<p class="err" role="alert">${erreur ? 'Code incorrect' : ''}</p>
</form></body></html>`;
  return new Response(html, {
    status: 401,
    headers: {
      ...ENTETES,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    },
  });
}

export default async function middleware(request: Request): Promise<Response | undefined> {
  const url = new URL(request.url);

  if (url.pathname === '/__acces' && request.method === 'POST') {
    let code = '';
    let suivant = '/';
    try {
      const f = await request.formData();
      code = String(f.get('code') || '').trim();
      suivant = retour(f.get('suivant'));
    } catch (e) { /* formulaire illisible : traité comme un code faux */ }
    if (!egal(await sha256(code), HASH)) {
      await new Promise((r) => setTimeout(r, 800)); // ralentit les essais en série
      return pageCode(suivant, true);
    }
    const exp = String(Math.floor(Date.now() / 1000) + DUREE_S);
    const jeton = exp + '.' + (await signer(exp));
    return new Response(null, {
      status: 303,
      headers: {
        ...ENTETES,
        Location: suivant,
        'Set-Cookie': `${COOKIE}=${jeton}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DUREE_S}`,
      },
    });
  }

  if (url.pathname === '/__sortir') {
    return new Response(null, {
      status: 303,
      headers: { ...ENTETES, Location: '/', 'Set-Cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` },
    });
  }

  if (LIBRES.has(url.pathname) || PREFIXES_LIBRES.some((p) => url.pathname.startsWith(p))) return undefined;
  if (await connecte(request)) return undefined; // session ouverte : la requête continue vers le fichier demandé
  return pageCode(url.pathname + url.search, false);
}
