// Landing de BAiT: muestra negocios de distintos rubros, cada uno con su marca, y deja crear el propio.
import { RUBROS, TRABAJOS, NIVELES, CONTACTOS, EJEMPLOS, PROPIO, LETRAS } from './data.js';
import { ICONOS, SIMBOLOS } from './iconos.js';
import { web, sis, cel, aviso, recibo, firma, marco, colores } from './mocks.js';

const $ = (s) => document.querySelector(s); const $$ = (s) => document.querySelectorAll(s);
const lista = (a) => a.map((x) => `<li>${x}</li>`).join('');
const logo = '<a class="logo" href="https://bait.com.ar" aria-label="BAiT Ingeniería"><svg><use href="#bait"/></svg></a>';
const uso = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;
const COLORES = { '#75ca89': 'Verde', '#35c4a8': 'Turquesa', '#3f8cff': 'Azul', '#9277ff': 'Violeta', '#ff5470': 'Rosa', '#ff6b2c': 'Naranja', '#ffc928': 'Amarillo', '#e4ddcf': 'Arena' };
const SIN_LOGO = 'PNG, JPG o SVG. No sale de tu navegador.';

// Los ejemplos.
const N = Object.fromEntries(EJEMPLOS.map((id) => [id, { id, nombre: RUBROS[id].nombre, icono: RUBROS[id].marca, color: RUBROS[id].color, letra: id }]));
// El negocio de la persona. Ícono y letra siguen al rubro hasta que los elige.
const st = { creado: false, id: 'otro', nombre: '', otro: '', color: PROPIO.color, icono: null, letra: null, logo: null, sin: new Set() };
const nombre = () => st.nombre.trim() || 'Tu negocio';
const icono = () => st.icono ?? PROPIO.icono[st.id];
const letra = () => st.letra ?? (st.id === 'otro' ? 'comercio' : st.id);
const propio = () => ({ id: st.id, nombre: nombre(), icono: 'viva' });

const pieza = (id, f, t, cls = '') => `<figure class="${cls}">${f(N[id])}<figcaption><b>${RUBROS[id].rubro}</b>${t}</figcaption></figure>`;
const capa = (id, html) => `<div class="capa" data-capa="${id}">${html}</div>`;
const pausa = '<button type="button" class="pausa" data-pausa></button>';
const fila = ([h, , t, d, a], r) => `<tr><td>${h}${r ? `<span>${r}</span>` : ''}</td><td><b>${t}</b> ${d}</td><td>${a}</td></tr>`;
const DIA = [['gym', 0], ['taller', 1], ['estudio', 2], ['inmo', 3], ['comercio', 3], ['comida', 1]];
const opcion = (n, v, t, c, x = '') => `<label title="${t}" ${x}><input type="radio" name="${n}" value="${v}" aria-label="${t}">${c}</label>`;

document.querySelector('#app').innerHTML = `${SIMBOLOS}
<header class="tope ancho">${logo}<a href="#web">Página web</a><a href="#sistema">Sistema</a><a href="#contratar">Qué contratar</a><a href="#trabajos">Trabajos</a><a class="boton" href="#contacto">Escribinos</a></header>
<main>
<section class="marca" id="negocios">
  <div class="intro"><h1>Webs y sistemas con la marca de cada negocio.</h1></div>
  <div class="muestra">${EJEMPLOS.map((id) => capa(id, `<div class="fondo" style="${colores(N[id].color)}">${web(N[id])}${sis(N[id])}</div>`)).join('')}${capa('propio', '<div class="fondo"><div data-web></div><div data-sis></div></div>')}</div>
  <div class="negocios">
    ${EJEMPLOS.map((id) => `<button type="button" ${marco(N[id])} neg" data-ver="${id}">${firma(N[id])}<span>${RUBROS[id].rubro}</span></button>`).join('')}
    <button type="button" class="neg propio" data-ver="propio" data-crear></button>${pausa}
  </div>
  <form onsubmit="return false" hidden>
    <div class="titulo"><h2 tabindex="-1">Creá el tuyo</h2><button type="button" class="enlace" id="volver">Ver los ejemplos</button></div>
    <label class="campo">Nombre del negocio<input id="nombre" maxlength="32" autocomplete="off" placeholder="Tu negocio"></label>
    <label class="campo">Rubro<select id="rubro">${[...EJEMPLOS, 'otro'].map((id) => `<option value="${id}">${RUBROS[id].rubro}</option>`).join('')}</select></label>
    <label class="campo todo" id="cual">¿Cuál es tu rubro?<input id="otro" maxlength="24" autocomplete="off" placeholder="Veterinaria, peluquería, vivero"></label>
    <fieldset class="iconos"><legend>Ícono</legend><div>${Object.entries(ICONOS).map(([id, n]) => opcion('icono', id, n, uso(id))).join('')}${opcion('icono', 'inicial', 'Inicial del nombre', '<span data-inicial></span>')}</div>
      <div class="subir"><button type="button" class="enlace" id="subir">Usar mi logo</button><span id="estado" role="status">${SIN_LOGO}</span><input type="file" id="archivo" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden></div></fieldset>
    <fieldset class="letras"><legend>Estilo</legend><div>${Object.entries(LETRAS).map(([id, n]) => opcion('letra', id, n, '<span class="firma">Aa</span>', `class="l-${id}"`)).join('')}</div></fieldset>
    <fieldset class="colores"><legend>Color</legend><div>${Object.entries(COLORES).map(([c, n]) => opcion('color', c, n, '<i></i>', `style="--k:${c}"`)).join('')}<label class="otro">Otro<input type="color" aria-label="Otro color"><i></i></label></div></fieldset>
  </form>
</section>
<section class="ancho pieza" id="tuyo" hidden><div><h2 class="propio" data-n></h2><p>Tu marca en el celular, en los avisos y en los recibos.</p><ul data-lweb></ul></div><div class="tres"><figure><div data-cel></div><figcaption>La página en el celular</figcaption></figure><figure><div data-aviso></div><figcaption>El aviso al cliente</figcaption></figure><figure><div data-recibo></div><figcaption>El recibo</figcaption></figure></div></section>
<section class="ancho" id="web"><h2>Página web, avisos y recibos</h2><p class="bajada">Cada rubro necesita algo distinto: vender, tomar turnos, mostrar propiedades.</p>
  <div class="galeria">${pieza('comercio', web, 'Catálogo con buscador, stock al día y pago online', 'grande')}<div class="tira">${pieza('inmo', cel, 'Propiedades y pedido de visita')}${pieza('comida', cel, 'Carta con precios y pedidos')}${pieza('gym', aviso, 'Reservas y vencimientos')}${pieza('taller', recibo, 'Comprobante de cada trabajo')}${pieza('estudio', cel, 'Servicios y pedido de reunión')}</div></div></section>
<section class="ancho" id="sistema"><h2>Sistema</h2><p class="bajada">Para manejar el negocio en un solo lugar, con los módulos que usa cada rubro.</p>
  <div class="solapas">${EJEMPLOS.map((id) => `<button type="button" data-ver="${id}">${RUBROS[id].rubro}</button>`).join('')}<button type="button" class="propio" data-ver="propio" data-n hidden></button>${pausa}</div>
  <div class="capas">${EJEMPLOS.map((id) => capa(id, `<div class="pieza"><ul>${lista(RUBROS[id].hace)}</ul><div class="pantalla">${sis(N[id])}</div></div>`)).join('')}${capa('propio', '<div class="pieza"><div><p>Elegí los módulos que usarías.</p><div data-mods></div></div><div class="pantalla" data-sis></div></div>')}</div></section>
<section class="ancho dia"><h2 data-tdia></h2><table><thead><tr><th>Hora</th><th>Con la web y el sistema</th><th>Antes</th></tr></thead><tbody data-dia></tbody></table></section>
<section class="ancho" id="contratar"><h2>Qué podés contratar</h2><div class="niveles">${NIVELES.map(([t, p, l]) => `<div><h3>${t}</h3><p>${p}</p><ul>${lista(l)}</ul></div>`).join('')}</div><p class="nota">Podés empezar por la página y sumar el sistema después. Cada proyecto se presupuesta por escrito.</p></section>
<section class="ancho" id="trabajos"><h2>Trabajos hechos</h2><div class="trabajos">${TRABAJOS.map(([n, r, d, f]) => `<figure><div><img src="${new URL(`logos/${f}`, import.meta.url).href}" alt="${n}" loading="lazy"></div><figcaption><b>${r}</b>${d}</figcaption></figure>`).join('')}</div></section>
<section class="contacto" id="contacto"><div class="cierre"><div class="mosaico">${EJEMPLOS.map((id) => `<div ${marco(N[id])}">${firma(N[id])}</div>`).join('')}</div><div class="lema propio" hidden>${firma(propio())}</div></div><div class="datos"><h2>Lo hacemos con tu marca</h2><p>Contanos qué vendés y cómo trabajás hoy.</p>${CONTACTOS.map(([n, t, w]) => `<div class="persona"><b>${n}</b><span>${t}</span><a class="boton" data-wa="${w}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp a ${n}">WhatsApp</a></div>`).join('')}<a class="mail" href="mailto:baitingenieria@gmail.com">baitingenieria@gmail.com</a></div></section>
</main>
<footer class="ancho pie">${logo}<span>Los negocios, los precios y los datos de las pantallas son de ejemplo.</span><a href="https://bait.com.ar">bait.com.ar</a></footer>`;

// Muestra un negocio por vez y pasa solo al siguiente. Espera si la sección no se ve, si hay foco adentro o si el mouse está
// sobre la pantalla; elegir uno lo deja fijo.
const quieto = matchMedia('(prefers-reduced-motion:reduce)');
function rotador(raiz, inicio) {
  let actual, visible = false, anda = !quieto.matches; const capas = raiz.querySelector('.muestra,.capas'); const boton = raiz.querySelector('[data-pausa]');
  const ver = (id) => { actual = id; raiz.querySelectorAll('[data-capa]').forEach((e) => e.classList.toggle('on', e.dataset.capa === id)); raiz.querySelectorAll('[data-ver]').forEach((e) => e.setAttribute('aria-pressed', e.dataset.ver === id)); };
  const andar = (v) => { anda = v; boton.textContent = v ? 'Pausar' : 'Reproducir'; };
  const seguir = () => { const ids = [...EJEMPLOS, ...(st.creado ? ['propio'] : [])]; ver(ids[(ids.indexOf(actual) + 1) % ids.length]); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 }).observe(capas);
  setInterval(() => { if (anda && visible && !document.hidden && !capas.matches(':hover') && !raiz.querySelector(':focus-visible')) seguir(); }, 4500);
  boton.addEventListener('click', () => { andar(!anda); if (anda) seguir(); });
  andar(anda); ver(inicio); return { fijar: (id) => { andar(false); ver(id); }, andar };
}
const arriba = rotador($('#negocios'), EJEMPLOS[0]); const abajo = rotador($('#sistema'), 'gym');

// Achica el nombre hasta que entra en su caja.
const ajustar = () => { const l = $('.lema'); if (l.hidden) return; const f = l.firstElementChild; f.style.fontSize = ''; const k = l.clientWidth / f.scrollWidth; if (k < 1) f.style.fontSize = `${parseFloat(getComputedStyle(f).fontSize) * k * 0.99}px`; };

// La marca propia: variables y letra en :root, símbolo #viva, textos y mensaje de WhatsApp.
function pintar() {
  const c = st.color, n = nombre(), i = icono(); const raiz = document.documentElement;
  raiz.style.cssText = colores(c); raiz.className = `l-${letra()}${i === 'logo' ? ' subido' : ''}`; const viva = $('#viva'); viva.replaceChildren();
  const nodo = (t, a, texto) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); if (texto) e.textContent = texto; return e; };
  const lado = { width: 120, height: 120 }; const inicial = [...n][0].toLocaleUpperCase('es');
  if (i === 'logo') viva.append(nodo('image', { ...lado, href: st.logo }));
  else if (i === 'inicial') { const m = nodo('mask', { id: 'calada' }); m.append(nodo('rect', { ...lado, fill: '#fff' }), nodo('text', { x: 60, y: 62, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font:800 86px Satoshi', fill: '#000' }, inicial)); viva.append(m, nodo('rect', { ...lado, rx: 28, fill: 'currentColor', mask: 'url(#calada)' })); }
  else viva.append(nodo('use', { ...lado, href: `#${i}` }));
  $('[data-inicial]').textContent = inicial; $$('.propio[data-n],.propio [data-n]').forEach((e) => { e.textContent = n; });
  const rubro = st.otro.trim(); $$('[data-rubro]').forEach((e) => { e.textContent = rubro ? rubro[0].toLocaleUpperCase('es') + rubro.slice(1) : 'Tu rubro'; });
  for (const [k, v] of [['icono', i], ['letra', letra()], ['color', c]]) $$(`[name=${k}]`).forEach((r) => { r.checked = r.value === v; });
  $('.otro').classList.toggle('puesto', !(c in COLORES)); $('.otro').style.setProperty('--k', c); $('.otro input').value = c;
  $$('.propio [data-mod]').forEach((e) => { e.hidden = st.sin.has(e.textContent); });
  const r = RUBROS[st.id]; const tengo = st.id === 'otro' && rubro ? `un negocio (${rubro})` : r.un;
  const t = encodeURIComponent(st.creado ? `Hola, BAiT. Tengo ${tengo}${st.nombre.trim() ? ` que se llama ${n}` : ''}. Me interesa una web o un sistema con: ${r.sis.filter((x) => !st.sin.has(x)).join(', ')}.` : 'Hola, BAiT. Quiero consultar por una web o un sistema para mi negocio.');
  $$('[data-wa]').forEach((a) => { a.href = `https://wa.me/${a.dataset.wa}?text=${t}`; }); ajustar();
}
// Rehace las pantallas propias: solo hace falta cuando cambia el rubro.
function armar() {
  const r = RUBROS[st.id], n = propio(); st.sin.clear(); $('#rubro').value = st.id; $('#cual').hidden = st.id !== 'otro';
  for (const [k, f] of Object.entries({ web, sis, cel, aviso, recibo })) $$(`[data-${k}]`).forEach((e) => { e.innerHTML = f(n); });
  $('[data-lweb]').innerHTML = lista(r.web); $('[data-mods]').innerHTML = r.sis.map((x) => `<label><input type="checkbox" value="${x}" checked><span>${x}</span></label>`).join('');
  $('[data-crear]').innerHTML = st.creado ? `${firma(n)}<span>Editar</span>` : '<b><i></i>Creá el tuyo</b>';
  $('[data-tdia]').innerHTML = st.creado ? 'Un día en <span class="propio"><span data-n></span></span>' : 'Un día de trabajo';
  $('[data-dia]').innerHTML = st.creado ? r.dia.map((d) => fila(d)).join('') : DIA.map(([id, i]) => fila(RUBROS[id].dia[i], RUBROS[id].rubro)).join('');
  for (const [s, v] of [['#tuyo', !st.creado], ['.solapas .propio', !st.creado], ['.lema', !st.creado], ['.mosaico', st.creado]]) $(s).hidden = v;
  pintar();
}
const estado = (t, mal = false) => { $('#estado').textContent = t; $('#estado').classList.toggle('mal', mal); };
// Con el primer cambio, el negocio de la persona se suma a los ejemplos y al resto de la página.
const crear = () => { if (!st.creado) { st.creado = true; armar(); abajo.fijar('propio'); } };
const editar = (v) => { $('form').hidden = !v; $('.intro').hidden = $('.negocios').hidden = v; $('#negocios').classList.toggle('editando', v); };

$$('.negocios [data-ver]').forEach((b) => b.addEventListener('click', () => {
  arriba.fijar(b.dataset.ver); if (b.dataset.ver !== 'propio') return abajo.fijar(b.dataset.ver);
  editar(true); $('#negocios').scrollIntoView({ block: 'start' }); (matchMedia('(pointer:fine)').matches ? $('#nombre') : $('form h2')).focus({ preventScroll: true });
}));
$$('.solapas [data-ver]').forEach((b) => b.addEventListener('click', () => abajo.fijar(b.dataset.ver)));
$('#volver').addEventListener('click', () => { editar(false); $('[data-crear]').focus({ preventScroll: true }); if (!quieto.matches) arriba.andar(true); });
$('#subir').addEventListener('click', () => $('#archivo').click());
$('#archivo').addEventListener('change', async ({ target }) => {
  const f = target.files[0]; target.value = ''; if (!f) return;
  if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type)) return estado('Ese archivo no sirve. Probá con PNG, JPG o SVG.', true);
  if (f.size > 4e6) return estado('El archivo pesa más de 4 MB. Probá con uno más liviano.', true);
  const url = await new Promise((ok) => { const l = new FileReader(); l.onload = () => ok(l.result); l.readAsDataURL(f); });
  try { const im = new Image(); im.src = url; await im.decode(); } catch { return estado('No pudimos abrir la imagen. Probá con otra.', true); }
  crear(); st.logo = url; st.icono = 'logo'; estado(`En uso: ${f.name}`); pintar();
});
$('form').addEventListener('input', ({ target: t }) => {
  if (t.type === 'file') return; crear();
  if (t.id === 'rubro') { st.id = t.value; return armar(); }
  if (t.id === 'nombre') st.nombre = t.value; else if (t.id === 'otro') st.otro = t.value; else if (t.name === 'icono') { st.icono = t.value; estado(SIN_LOGO); } else if (t.name === 'letra') st.letra = t.value; else st.color = t.value;
  pintar();
});
$('[data-mods]').addEventListener('change', ({ target: t }) => { st.sin[t.checked ? 'delete' : 'add'](t.value); pintar(); });
addEventListener('resize', ajustar); armar(); document.fonts.ready.then(ajustar);
