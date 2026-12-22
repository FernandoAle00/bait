// Negocios de ejemplo. Nombres, precios y clientes son ficticios.
// `web` y `hace` son lo que resuelve cada pieza; `sis`, el menú de la pantalla; `dia`, la tabla con el antes.
export const RUBROS = {
  gym: {
    rubro: 'Gimnasio', un: 'un gimnasio', nombre: 'Órbita', color: '#9277ff', marca: 'm-orbita',
    web: ['Clases y horarios', 'Reserva desde el celular', 'Planes y precios', 'Alta de socios'],
    sis: ['Clases', 'Socios', 'Cuotas', 'Rutinas', 'Avisos', 'Reportes'],
    hace: ['Cupos y asistencia por clase', 'Cuotas, planes y vencimientos', 'Rutinas en el celular del socio', 'Avisos automáticos'],
    dia: [
      ['07:40', 'web', 'Inés reserva la clase de las 18:30.', 'Elige el horario en tu página. El cupo baja solo y queda 1 lugar.', 'Un mensaje a las siete de la mañana.'],
      ['10:15', 'sis', 'Entra la cuota de Julia.', 'Paga con Mercado Pago y su cuota pasa a estar al día.', 'Buscar la transferencia y tacharla en la planilla.'],
      ['15:00', 'sis', 'Salen los avisos de vencimiento.', 'Los socios que vencen en tres días reciben una notificación.', 'Escribirles de a uno.'],
      ['18:24', 'sis', 'El profe toma asistencia.', 'Marca quién llegó desde su celular: 11 de 12.', 'Una hoja en la recepción.'],
      ['21:30', 'sis', 'Cerrás el día.', 'Ves lo cobrado, quién debe y qué clase se llenó.', 'Sumar a mano antes de irte.'],
    ],
  },
  taller: {
    rubro: 'Taller', un: 'un taller', nombre: 'Pistón', color: '#3f8cff', marca: 'm-piston',
    web: ['Servicios y horarios', 'Turno online por patente', 'Ubicación y contacto', 'Consulta por WhatsApp'],
    sis: ['Órdenes', 'Vehículos', 'Stock', 'Caja', 'Cuentas', 'Reportes'],
    hace: ['Historial por patente', 'Repuestos que se descuentan solos', 'Caja y cuentas corrientes', 'Lista de lo que hay que comprar'],
    dia: [
      ['08:05', 'web', 'Piden turno para un cambio de aceite.', 'Cargan la patente en tu página y eligen el día.', 'Atender el teléfono con las manos en un motor.'],
      ['09:30', 'sis', 'Llega el auto y abrís la orden.', 'La patente trae el cliente, el vehículo y los trabajos anteriores.', 'Preguntar todo de nuevo.'],
      ['11:10', 'sis', 'Usás un filtro y 4 litros de aceite.', 'Se cargan en la orden y se descuentan del stock.', 'Acordarse de anotarlo.'],
      ['16:45', 'sis', 'El cliente retira y paga.', 'La orden queda pagada y el cobro entra en la caja.', 'Una libreta para la caja y otra para los trabajos.'],
      ['19:00', 'sis', 'Revisás qué hay que comprar.', 'El sistema lista los repuestos por debajo del mínimo.', 'Enterarse cuando ya no queda.'],
    ],
  },
  comida: {
    rubro: 'Gastronomía', un: 'un local de comidas', nombre: 'Brasa', color: '#ff6b2c', marca: 'm-brasa',
    web: ['Carta con precios', 'Pedidos para retirar o enviar', 'Zona de envío', 'Pago online'],
    sis: ['Pedidos', 'Carta', 'Cocina', 'Caja', 'Stock', 'Reportes'],
    hace: ['Pedidos ordenados por estado', 'Comandas para la cocina', 'Caja por medio de pago', 'Precios que cambian una sola vez'],
    dia: [
      ['11:20', 'sis', 'Cambiás el precio de una hamburguesa.', 'Lo editás una vez y la carta online se actualiza.', 'Rehacer la imagen de la carta y volver a mandarla.'],
      ['20:32', 'web', 'Entra un pedido.', 'El cliente arma el pedido en tu página, con su dirección.', 'Leer audios y copiar la dirección a mano.'],
      ['20:33', 'sis', 'La comanda llega a la cocina.', 'Se imprime con las aclaraciones: sin cebolla.', 'Gritar el pedido.'],
      ['20:51', 'sis', 'El pedido sale.', 'Lo marcás listo y el cliente recibe el aviso.', 'Contestar «¿ya sale?» diez veces.'],
      ['00:10', 'sis', 'Cerrás la caja.', 'Efectivo, transferencias y tarjeta, cada uno con su total.', 'Contar tickets.'],
    ],
  },
  comercio: {
    rubro: 'Comercio', un: 'un comercio', nombre: 'La Tuerca', color: '#ffc928', marca: 'm-tuerca',
    web: ['Catálogo con buscador', 'Precio y stock al día', 'Carrito y pago online', 'Retiro o envío'],
    sis: ['Ventas', 'Productos', 'Stock', 'Compras', 'Clientes', 'Reportes'],
    hace: ['Un solo stock para web y mostrador', 'Compras y costos', 'Cuentas corrientes', 'Productos por reponer'],
    dia: [
      ['09:10', 'sis', 'Llega mercadería.', 'Cargás la compra una vez y suben el stock y los costos.', 'Pasar la factura a la planilla.'],
      ['12:40', 'web', 'Venden un taladro por la web.', 'El cliente paga online y elige retirarlo.', 'Responder «¿tenés?» por mensaje.'],
      ['12:40', 'sis', 'El stock baja en los dos lados.', 'La web y el mostrador miran el mismo número.', 'Vender dos veces la última unidad.'],
      ['17:25', 'sis', 'Un cliente lleva fiado.', 'La venta queda en su cuenta corriente.', 'El cuaderno.'],
      ['20:00', 'sis', 'Mirás qué se vendió.', 'Total del día, productos más vendidos y faltantes.', 'Hacerlo el domingo.'],
    ],
  },
  estudio: {
    rubro: 'Estudio', un: 'un estudio contable', nombre: 'Prisma', color: '#35c4a8', marca: 'm-prisma',
    web: ['Servicios por tipo de cliente', 'Equipo y matrículas', 'Consulta por WhatsApp', 'Pedido de reunión'],
    sis: ['Vencimientos', 'Clientes', 'Documentos', 'Honorarios', 'Tareas', 'Reportes'],
    hace: ['Vencimientos por cliente', 'Documentos en su carpeta', 'Recordatorios a quien falta', 'Honorarios del mes'],
    dia: [
      ['08:30', 'sis', 'Ves qué vence esta semana.', 'Cada cliente con sus obligaciones y lo que falta.', 'Cruzar el calendario con una planilla.'],
      ['10:05', 'web', 'Una PyME pide una reunión.', 'Leyó tus servicios en la página y eligió un horario.', 'Que te encuentren solo por recomendación.'],
      ['12:15', 'sis', 'Un cliente sube sus facturas.', 'Quedan en su carpeta y la tarea pasa a lista.', 'Buscar adjuntos en el correo.'],
      ['15:40', 'sis', 'Salen los recordatorios.', 'Solo a quienes todavía no mandaron los papeles.', 'Reclamar por WhatsApp.'],
      ['18:00', 'sis', 'Controlás los honorarios.', 'Quién pagó el mes y quién no.', 'Revisar el homebanking.'],
    ],
  },
  inmo: {
    rubro: 'Inmobiliaria', un: 'una inmobiliaria', nombre: 'Umbral', color: '#ff5470', marca: 'm-umbral',
    web: ['Propiedades con filtros', 'Ficha con fotos y mapa', 'Pedido de visita', 'Pedido de tasación'],
    sis: ['Contratos', 'Propiedades', 'Visitas', 'Cobros', 'Interesados', 'Reportes'],
    hace: ['Contratos y próximos ajustes', 'Cobros y recibos', 'Visitas e interesados', 'Propiedades sincronizadas con la web'],
    dia: [
      ['09:00', 'sis', 'Publicás una casa.', 'Cargás la ficha una vez y aparece en tu página.', 'Subirla a cada lugar por separado.'],
      ['11:35', 'web', 'Piden una visita.', 'Eligen día desde la ficha y el pedido llega con sus datos.', 'Un «me interesa» sin nombre.'],
      ['14:00', 'sis', 'Dos contratos ajustan en enero.', 'El sistema avisa antes y deja preparado el nuevo importe.', 'Acordarse.'],
      ['16:20', 'sis', 'Registrás un alquiler cobrado.', 'Queda el recibo y lo que le corresponde al dueño.', 'Una planilla por propietario.'],
      ['18:30', 'sis', 'Marcás la casa como reservada.', 'La página lo muestra en el momento.', 'Seguir recibiendo consultas.'],
    ],
  },
  // Plantilla para cualquier otro rubro: la persona escribe el suyo.
  otro: {
    rubro: 'Otro rubro', un: 'un negocio', nombre: 'Tu negocio', color: '#75ca89', marca: 'inicial',
    web: ['Servicios y precios', 'Turnos online', 'Ubicación y horarios', 'Consulta por WhatsApp'],
    sis: ['Agenda', 'Clientes', 'Ventas', 'Stock', 'Caja', 'Reportes'],
    hace: ['Agenda por día y por persona', 'Historial de cada cliente', 'Ventas y caja', 'Avisos automáticos'],
    dia: [
      ['08:20', 'web', 'Entra un turno.', 'El cliente elige día y servicio en tu página.', 'Coordinar por mensaje.'],
      ['10:00', 'sis', 'Llega el primer cliente.', 'Abrís su ficha y ves lo que se hizo la última vez.', 'Confiar en la memoria.'],
      ['13:15', 'sis', 'Cobrás un servicio.', 'El cobro entra en la caja con su medio de pago.', 'Anotarlo en un cuaderno.'],
      ['17:00', 'sis', 'Salen los recordatorios de mañana.', 'Cada cliente recibe su horario.', 'Escribirles de a uno.'],
      ['20:00', 'sis', 'Cerrás el día.', 'Ves lo cobrado y lo que quedó pendiente.', 'Sumar a mano.'],
    ],
  },
};

// Orden en que rotan los ejemplos, y letra, color e ícono con que arranca el negocio que crea la persona.
export const EJEMPLOS = ['comida', 'gym', 'inmo', 'taller', 'estudio', 'comercio'];
export const PROPIO = { color: '#75ca89', icono: { comida: 'm-fork-knife', gym: 'm-barbell', inmo: 'm-key', taller: 'm-wrench', estudio: 'm-briefcase', comercio: 'm-shopping-bag', otro: 'inicial' } };
export const LETRAS = { comercio: 'Neutra', comida: 'Compacta', inmo: 'Geométrica', taller: 'Condensada', gym: 'Deportiva', estudio: 'Clásica' };

// Trabajos reales de BAiT. Descripciones tomadas de cada repositorio.
export const TRABAJOS = [
  ['Giro', 'Taller y lubricentro', 'Sistema de órdenes, stock, caja y compras', 'giro.webp'],
  ['MEGA', 'Lavadero', 'Sistema de turnos, caja y tickets', 'mega-light.webp'],
  ['Personal Fit', 'Gimnasio', 'App de clases, asistencia y pagos', 'personal-fit.webp'],
  ['Todo3D', 'Impresión 3D', 'Tienda online y sistema de producción', 'todo3d-light.webp'],
  ['Barbier', 'Inmobiliaria', 'Sitio de propiedades con administración', 'barbier-light.svg'],
  ['MM & Asociados', 'Estudio contable', 'Página web', 'mm-asociados-light.svg'],
  ['Monte Vera', 'Turismo', 'Página web', 'monte-vera.webp'],
  ['We Marketing', 'Agencia', 'Página web', 'we-marketing-light.svg'],
];

export const NIVELES = [
  ['Página web', 'Para que te encuentren y te escriban.', ['Diseño con tu marca', 'Adaptada a celular', 'Preparada para Google', 'Botón de WhatsApp']],
  ['Web con ventas o turnos', 'Para que compren o reserven sin esperarte.', ['Catálogo o agenda', 'Carrito o reservas', 'Pago online', 'Avisos al cliente']],
  ['Sistema a medida', 'Para manejar el negocio en un solo lugar.', ['Clientes y stock', 'Caja y cuentas corrientes', 'Permisos por persona', 'Reportes']],
];

export const CONTACTOS = [
  ['Ing. Lautaro Barella', '+54 9 342 463 3418', '5493424633418'],
  ['Ing. Fernando Ale', '+54 9 342 468 4227', '5493424684227'],
];
