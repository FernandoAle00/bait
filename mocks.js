// Pantallas de ejemplo en HTML, con fotos de dominio público (ver fotos/CREDITOS.md). Toda medida está en em, y el em
// depende del ancho del contenedor: la misma pantalla sirve en miniatura y a sangre.
import { RUBROS } from './data.js';

const marca = (id, c = 'mk') => `<svg class="${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
// Un negocio es { id, nombre, icono, color, letra }: `id` elige las pantallas; el resto es su marca.
// El que crea la persona usa el ícono `viva` y toma color y letra de :root; los ejemplos los traen en `marco`.
const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const firma = (n) => `<span class="firma">${marca(n.icono)}<span data-n>${esc(n.nombre)}</span></span>`;
export const colores = (c) => `--c:${c};--ct:${tinta(c)};--cl:${claro(c)};--co:${oscuro(c)}`;
export const marco = (n) => (n.icono === 'viva' ? 'class="propio' : `style="${colores(n.color)}" class="l-${n.letra}`);
const FOTOS = new URL('fotos/', import.meta.url).href;
const foto = (n) => `<img class="ft" src="${FOTOS}${n}.webp" alt="">`;
const campos = (l, cta) => `<div class="barra">${l.map(([a, b]) => `<span>${a}<b>${b}</b></span>`).join('')}<b class="cta">${cta}</b></div>`;

const WEB = {
  gym: (r) => `${foto('gym')}<nav>${firma(r)}<span>Clases</span><span>Planes</span><span>Sede</span><b class="cta">Hacerme socio</b></nav>
    <div class="tit">Entrená con un plan<br>y con gente al lado.</div>
    <ul class="hor"><li><i>Hoy 17:30</i><b>Spinning</b><i>4 lugares</i></li><li><i>Hoy 18:30</i><b>Funcional</b><i>1 lugar</i></li><li><i>Hoy 19:30</i><b>Fuerza</b><i>6 lugares</i></li><li class="on"><b>Reservar</b></li></ul>`,
  taller: (r) => `${foto('taller')}<nav>${firma(r)}<span>Servicios</span><span>Repuestos</span><span>Ubicación</span></nav>
    <div class="tit">Mecánica general,<br>frenos y lubricentro.</div>
    ${campos([['Patente', 'AB 123 CD'], ['Servicio', 'Aceite y filtro'], ['Día', 'Martes, 9:30']], 'Pedir turno')}`,
  comida: (r) => `${foto('comida')}<nav>${firma(r)}<span>Carta</span><span>Envíos</span><span>Horarios</span><b class="cta">Pedir</b></nav>
    <div class="tit">Hamburguesas<br>a la parrilla.</div>
    <ul class="carta"><li><b>Clásica</b><i>Carne, cheddar, cebolla morada</i><b>$ 9.800</b></li><li><b>Doble</b><i>Dos medallones, panceta</i><b>$ 12.400</b></li><li><b>Papas</b><i>Con alioli</i><b>$ 5.200</b></li></ul>`,
  comercio: (r) => `<nav>${firma(r)}<span class="buscar">Buscar en 1.240 productos</span><span>Mi cuenta</span><b class="cta">Carrito, 2</b></nav>
    <div class="cats"><b>Herramientas</b><span>Pinturas</span><span>Electricidad</span><span>Bulonería</span><span>Jardín</span></div>
    <ul class="prod">${[['Juego de tubos, 40 piezas', '96.300', '7 en stock'], ['Taladro percutor 13 mm', '84.500', '3 en stock'], ['Kit de mano, 12 piezas', '58.900', '11 en stock'], ['Hojas de repuesto', '8.700', '26 en stock']].map(([n, v, s], i) => `<li>${foto(`comercio-${i + 1}`)}${n}<b>$ ${v}</b><i>${s}</i></li>`).join('')}</ul>`,
  estudio: (r) => `${foto('estudio')}<nav>${firma(r)}<span>Servicios</span><span>Equipo</span><span>Contacto</span></nav>
    <div class="tit">Impuestos, sueldos<br>y balances al día.</div><b class="cta">Pedir una reunión</b>
    <ul class="serv"><li>Monotributo</li><li>Sociedades</li><li>Sueldos</li><li>Balances</li></ul>`,
  inmo: (r) => `${foto('inmo')}<nav>${firma(r)}<span>Comprar</span><span>Alquilar</span><span>Tasar</span></nav>
    <div class="tit">Casas y departamentos<br>en Santa Fe.</div>
    ${campos([['Operación', 'Alquilar'], ['Zona', 'Guadalupe'], ['Dormitorios', '2 o más']], 'Ver 14 casas')}`,
  otro: (r) => `<div class="arte">${marca(r.icono)}</div><nav>${firma(r)}<span>Servicios</span><span>Precios</span><span>Contacto</span></nav>
    <div class="tit" data-rubro>Tu rubro</div><b class="cta">Pedir turno</b>
    <ul class="serv"><li>Servicios y precios</li><li>Turnos online</li><li>Ubicación</li><li>WhatsApp</li></ul>`,
};

const fila = (c, cls = '') => `<div class="fila ${cls}">${c.map((x) => `<span>${x}</span>`).join('')}</div>`;
const est = (t, k) => `<i class="est ${k}">${t}</i>`;
const cifras = (l) => `<div class="cifras">${l.map(([n, t]) => `<div>${t}<b>${n}</b></div>`).join('')}</div>`;
const panel = (t, c, cls = '') => `<div class="pn ${cls}"><h6>${t}</h6>${c}</div>`;
// Barras con su etiqueta debajo; `on` marca la que se comenta.
const barras = (d, on) => { const M = Math.max(...d.map((x) => x[1])); return `<div class="brs">${d.map(([t, v], i) => `<div class="${i === on ? 'on' : ''}"><i style="height:${(v / M) * 100}%"></i><span>${t}</span></div>`).join('')}</div>`; };
const anillo = (p, t) => `<div class="ani"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" pathLength="100"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 50 50)"/></svg><b>${p} %</b><span>${t}</span></div>`;

const SIS = {
  gym: () => {
    const g = [['08:00', 7, 9, 6, 10, 8], ['17:30', 8, 6, 9, 7, 8], ['18:30', 12, 11, 12, 10, 11], ['19:30', 9, 12, 8, 11, 6]];
    return ['Clases de la semana', 'Nueva clase', `${cifras([['$ 2.856.000', 'Cobrado en diciembre'], ['68', 'Socios al día'], ['6', 'Cuotas por vencer']])}<div class="dos a">
      ${panel('Lugares ocupados, sobre 12', `<div class="sem"><span></span>${['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((d) => `<span>${d}</span>`).join('')}${g.map(([h, ...n]) => `<span>${h}</span>${n.map((x) => `<div class="${x === 12 ? 'full' : ''}"><b>${x}</b><i>${'<u></u>'.repeat(x)}${'<s></s>'.repeat(12 - x)}</i></div>`).join('')}`).join('')}</div>`)}
      ${panel('Asistencia del mes', anillo(85, '412 de 485 reservas'))}</div>`];
  },
  taller: () => ['Órdenes de hoy', 'Nueva orden', `${cifras([['$ 544.300', 'Total en órdenes'], ['4', 'Vehículos en el taller'], ['2', 'Repuestos bajo el mínimo']])}<div class="dos b"><div class="t5">${fila(['Patente', 'Trabajo', 'Estado', 'Total'], 'cab')}
      ${fila(['<b>AB 123 CD</b>', 'Aceite y filtro', est('En taller', 'on'), '$ 68.400'], 'sel')}
      ${fila(['<b>AE 456 FG</b>', 'Tren delantero', est('Sin repuesto', 'no'), '$ 312.000'])}
      ${fila(['<b>MKT 789</b>', 'Frenos', est('Listo', 'ok'), '$ 145.900'])}
      ${fila(['<b>AC 234 HI</b>', 'Lavado', est('Listo', 'ok'), '$ 18.000'])}</div>
      ${panel('AB 123 CD', `<dl><dt>Vehículo</dt><dd>Gol Trend</dd><dt>Visita previa</dt><dd>14 jun</dd><dt>Filtro</dt><dd>1 unidad</dd><dt>Aceite</dt><dd>4 litros</dd><dt>Trabajo</dt><dd>$ 22.000</dd></dl><b class="btn">Cerrar y cobrar</b>`)}</div>`],
  comida: () => {
    const col = (t, k, x) => `<div class="col ${k}"><h6>${t}<b>${x.length}</b></h6>${x.map(([n, d, p]) => `<div class="tk"><b>${n}<em>${p}</em></b>${d}</div>`).join('')}</div>`;
    return ['Pedidos de esta noche', 'Cargar pedido', `${cifras([['$ 486.200', 'Vendido hoy'], ['38', 'Pedidos'], ['19 min', 'De pedido a salida']])}<div class="dos c"><div class="kan">${col('Nuevos', 'a', [['Sofía', '2 clásicas, sin cebolla', '20:32'], ['Mateo', '1 doble, 1 papas', '20:34']])}${col('En cocina', 'b', [['Lucía', '3 dobles', '20:21'], ['Bruno', '1 clásica, 2 papas', '20:27']])}${col('Listos', 'c', [['Emma', '2 clásicas, retira', '20:15'], ['Tomás', '1 doble, envío', '20:11']])}</div>
      ${panel('Por hora', barras([['19', 4], ['20', 13], ['21', 11], ['22', 7], ['23', 3]], 1))}</div>`];
  },
  comercio: () => ['Productos y stock', 'Nueva venta', `${cifras([['$ 918.400', 'Vendido hoy'], ['31', 'Ventas, 9 por la web'], ['2', 'Productos por reponer']])}<div class="dos b"><div class="t4">${fila(['Producto', 'Precio', 'Stock', ''], 'cab')}
      ${[['Juego de tubos', '96.300', 7, 40], ['Taladro 13 mm', '84.500', 3, 12], ['Kit de mano', '58.900', 11, 62], ['Hojas de repuesto', '8.700', 26, 92], ['Disco de corte', '2.400', 2, 6]].map(([n, p, s, w]) => fila([`<b>${n}</b>`, `$ ${p}`, `${s}`, `<i class="bar ${w < 15 ? 'bajo' : ''}" style="--w:${w}%"></i>`])).join('')}</div>
      ${panel('Venta en mostrador', `<dl><dt>Taladro</dt><dd>$ 84.500</dd><dt>Hojas × 2</dt><dd>$ 17.400</dd><dt class="tot">Total</dt><dd class="tot">$ 101.900</dd></dl><b class="btn">Cobrar</b>`)}</div>`],
  estudio: () => {
    const S = { l: est('Presentado', 'ok'), f: est('Faltan datos', 'no'), d: est('En curso', 'on'), n: '<i class="nada">No aplica</i>' };
    return ['Vencimientos de diciembre', 'Nueva tarea', `${cifras([['5', 'Presentados'], ['4', 'En curso'], ['3', 'Esperan datos del cliente']])}<div class="t5 mat">${fila(['Cliente', 'Sueldos, día 7', 'IIBB, día 15', 'IVA, día 21', 'Honorarios'], 'cab')}
      ${[['Panadería Sur', 'lld'], ['Transporte Vega', 'ldf'], ['Clínica Norte', 'lld'], ['Indumentaria Lía', 'nff'], ['Kiosco Alem', 'ndn']].map(([n, e], i) => fila([`<b>${n}</b>`, S[e[0]], S[e[1]], S[e[2]], i === 3 ? 'Debe' : 'Pagado'])).join('')}</div>`];
  },
  inmo: () => ['Contratos de alquiler', 'Nuevo contrato', `${cifras([['34', 'Contratos vigentes'], ['2', 'Ajustan en enero'], ['5', 'Visitas esta semana']])}<div class="dos a">${panel('Duración y próximo ajuste', `<div class="gantt"><div class="hoy"></div><div class="eje"><span></span><span>2025</span><span>2026</span><span>2027</span><span>2028</span></div>
      ${[['Bv. Gálvez 1240', 10, 50, '$ 620.000'], ['San Martín 2875', 22, 50, '$ 540.000'], ['P. Vittori 4100', 33, 50, '$ 780.000'], ['Güemes 3320', 47, 50, '$ 495.000']].map(([n, a, w, p]) => `<div class="g"><b>${n}</b><div><i style="left:${a}%;width:${w}%">${p}</i></div></div>`).join('')}</div>`)}
      ${panel('Alquileres cobrados', anillo(91, '31 de 34'))}</div>`],
  otro: () => ['Agenda de hoy', 'Nuevo turno', `${cifras([['$ 212.500', 'Cobrado hoy'], ['9', 'Turnos'], ['2', 'Sin confirmar']])}<div class="dos b"><div class="t5">${fila(['Hora', 'Cliente', 'Estado', 'Total'], 'cab')}
      ${[['09:00', 'Carla Ríos', est('Listo', 'ok'), '28.000'], ['10:30', 'Martín Sosa', est('En curso', 'on'), '35.500'], ['11:15', 'Paula Vega', est('Confirmado', 'ok'), '22.000'], ['14:00', 'Diego Luna', est('Sin confirmar', 'no'), '28.000']].map(([h, c, e, t], i) => fila([`<b>${h}</b>`, c, e, `$ ${t}`], i === 1 ? 'sel' : '')).join('')}</div>
      ${panel('Martín Sosa', '<dl><dt>Última visita</dt><dd>14 nov</dd><dt>Visitas</dt><dd>6</dd><dt>Saldo</dt><dd>Al día</dd><dt>Turno</dt><dd>$ 35.500</dd></dl><b class="btn">Cobrar</b>')}</div>`],
};

// Lo mismo en el celular, en un aviso y en un recibo.
const CEL = {
  gym: ['gym', 'Entrená con un plan y con gente al lado.', [['Spinning', 'Hoy, 17:30', '4 lugares'], ['Funcional', 'Hoy, 18:30', '1 lugar'], ['Fuerza', 'Hoy, 19:30', '6 lugares']], 'Reservar clase'],
  taller: ['taller', 'Mecánica general, frenos y lubricentro.', [['Aceite y filtro', 'Martes, 9:30', 'Libre'], ['Frenos', 'Martes, 14:00', 'Libre'], ['Tren delantero', 'Jueves, 8:00', 'Libre']], 'Pedir turno'],
  comida: ['comida', 'Hamburguesas a la parrilla.', [['Clásica', 'Cheddar, cebolla morada', '$ 9.800'], ['Doble', 'Dos medallones, panceta', '$ 12.400'], ['Papas', 'Con alioli', '$ 5.200']], 'Hacer un pedido'],
  comercio: ['comercio-1', 'Herramientas y bulonería.', [['Juego de tubos', '7 en stock', '$ 96.300'], ['Taladro 13 mm', '3 en stock', '$ 84.500'], ['Kit de mano', '11 en stock', '$ 58.900']], 'Ver el catálogo'],
  estudio: ['estudio', 'Impuestos, sueldos y balances al día.', [['Monotributo', 'Alta y recategorización', ''], ['Sueldos', 'Liquidación mensual', ''], ['Sociedades', 'Balances e impuestos', '']], 'Pedir una reunión'],
  inmo: ['inmo', 'Casas y departamentos en Santa Fe.', [['Bv. Gálvez 1240', '2 dormitorios', '$ 620.000'], ['San Martín 2875', '1 dormitorio', '$ 540.000'], ['Pedro Vittori 4100', '3 dormitorios', '$ 780.000']], 'Pedir una visita'],
  otro: ['', '<span data-rubro>Tu rubro</span>', [['Primera visita', 'Martes, 9:30', 'Libre'], ['Consulta', 'Martes, 14:00', 'Libre'], ['Presupuesto', 'Jueves, 10:00', 'Libre']], 'Pedir turno'],
};
const AVISO = {
  gym: ['Tu cuota vence en tres días.', 'Podés pagarla desde el celular.', 'Reserva confirmada.', 'Funcional, hoy a las 18:30.'], taller: ['Tu Gol Trend está listo.', 'Podés retirarlo hasta las 19.', 'Turno confirmado.', 'Martes a las 9:30.'], comida: ['Tu pedido ya salió.', 'Clásica y papas.', 'Recibimos tu pedido.', 'Sale en unos 20 minutos.'],
  comercio: ['Tu compra está lista.', 'Retirala en el local con tu DNI.', 'Pago aprobado.', 'Total: $ 101.900.'], estudio: ['Faltan tus facturas de diciembre.', 'Subilas antes del viernes.', 'Presentamos tu IVA.', 'El comprobante está en tu carpeta.'], inmo: ['Mañana a las 17 es la visita.', 'Bv. Gálvez 1240.', 'Tu recibo de diciembre.', 'Ya podés descargarlo.'], otro: ['Mañana a las 10:30 te esperamos.', 'Respondé para cambiar el turno.', 'Turno confirmado.', 'Martes a las 10:30.'],
};
const RECIBO = {
  gym: [['Plan mensual', 42000], ['Consulta de nutrición', 12000]], taller: [['Filtro de aceite', 14400], ['Aceite, 4 litros', 32000], ['Mano de obra', 22000]], comida: [['Clásica × 2', 19600], ['Papas', 5200]],
  comercio: [['Taladro 13 mm', 84500], ['Hojas × 2', 17400]], estudio: [['Honorarios de diciembre', 180000], ['Liquidación de sueldos', 45000]], inmo: [['Alquiler de diciembre', 620000], ['Expensas', 58000]], otro: [['Servicio', 35500], ['Producto', 12000]],
};
const caja = (cls, que, n, c) => `<div ${marco(n)} ${cls}" role="img" aria-label="Ejemplo de ${que}: ${RUBROS[n.id].rubro.toLowerCase()}">${c}</div>`;
const pesos = (n) => `$ ${n.toLocaleString('es-AR')}`;
export const web = (n) => caja('m', 'página web', n, `<div class="w w-${n.id}">${WEB[n.id](n)}</div>`);
export const sis = (n) => {
  const [t, b, c] = SIS[n.id]();
  return caja('m', 'sistema', n, `<div class="s"><aside>${firma(n)}${RUBROS[n.id].sis.map((x, i) => `<span data-mod class="${i ? '' : 'on'}">${x}</span>`).join('')}</aside><section><header><b>${t}</b><b class="btn">${b}</b></header>${c}</section></div>`);
};
export const cel = (n) => { const [f, t, l, b] = CEL[n.id]; return caja('cel', 'página en el celular', n, `<div class="ce">${f ? foto(f) : `<div class="ft arte">${marca(n.icono)}</div>`}${firma(n)}<div class="tit">${t}</div><ul>${l.map(([a, d, p]) => `<li><b>${a}</b><i>${d}</i><em>${p}</em></li>`).join('')}</ul><b class="cta">${b}</b></div>`); };
export const aviso = (n) => { const [t, d, t2, d2] = AVISO[n.id]; const av = (a, b) => `<div class="av"><span class="app">${marca(n.icono)}</span><div><i><span data-n>${esc(n.nombre)}</span></i><b>${a}</b>${b}</div></div>`; return caja('cel', 'aviso', n, `<div class="ce blo"><div class="hora">17:30<i>Lunes 21 de diciembre</i></div>${av(t, d)}${av(t2, d2)}</div>`); };
export const recibo = (n) => { const l = RECIBO[n.id]; return caja('pap', 'recibo', n, `<div class="pa">${firma(n)}<div class="nr"><b>Recibo 0148</b>21/12/2026</div><dl>${l.map(([a, v]) => `<dt>${a}</dt><dd>${pesos(v)}</dd>`).join('')}<dt class="tot">Total</dt><dd class="tot">${pesos(l.reduce((s, [, v]) => s + v, 0))}</dd></dl><p>Pagado por transferencia.</p></div>`); };

// Tinta legible sobre un color de marca, y versión del color apta para texto sobre negro.
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const tinta = (h) => (lum(h) > 0.18 ? '#000' : '#fff');
const claro = (h) => (lum(h) > 0.2 ? h : `color-mix(in oklab, ${h} 45%, white)`);
// Versión apta para papel blanco.
const oscuro = (h) => (lum(h) > 0.3 ? `color-mix(in oklab, ${h} 72%, black)` : h);
