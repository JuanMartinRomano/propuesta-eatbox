# FUNCIONES.md: qué ofrece hoy eatbox.com.ar y cómo lo conserva la propuesta

Relevamiento realizado el 15/12/2026 sobre eatbox.com.ar (tienda en Tiendanube) y sus páginas internas.
Marcas: `[x]` cumplido en la propuesta, `[ ]` pendiente, `(mejora propuesta)` no existe hoy en el sitio.
La columna "Dónde" indica el archivo de la propuesta donde se verifica cada ítem.

## Lo que NO se pudo leer del sitio actual (no se inventó)

- Carrito `/comprar/`, registro `/account/register` e inicio de sesión `/account/login/`: se renderizan con JavaScript y el relevamiento solo devolvió el título. Los campos, mensajes y validaciones reales de esas pantallas no se vieron. La propuesta los reemplaza por flujos de ejemplo que siguen la descripción de la guía "Cómo comprar" (pasos 1 a 10).
- Calendario real de fechas de entrega: aparece dentro del carrito (ícono de calendario) y no es legible. La propuesta usa reglas de ejemplo (martes a sábado, corte 17:00, fechas especiales de ejemplo).
- Costos de envío por código postal: el sitio los calcula en el carrito. Los valores de la propuesta son de ejemplo.
- Pasarela de pago: el sitio redirige a un proveedor externo. La propuesta no procesa pagos ni pide datos de tarjeta.
- Videos de YouTube de regeneración (Día de la Madre, La Crocantería) y los instructivos individuales de Mercadito/Dulce (decenas de páginas): se listan los nombres, sin reproducir cada paso.
- Formulario del popup de novedades: se observaron los campos Email, Nombre y Cumpleaños.

## Discrepancias detectadas en el sitio actual

- Franja de entrega: la página Envíos y Horarios de entrega dicen 12 a 22 hs; Cómo comprar y Cambios y devoluciones dicen 14 a 21 hs. La propuesta usa 12 a 22 hs (como pide el brief) y lo señala en el README.
- Monto mínimo de compra de $200.000 (Preguntas frecuentes) contrasta con productos de $25.000 a $40.000. La propuesta lo muestra como barra de progreso informativa que no bloquea la compra de prueba.
- En la portada cada producto muestra un segundo precio "$0" (residuo de plantilla). No se replicó.

---

## 1. Franja de aviso y navegación

| Estado | Función del sitio actual | Dónde |
|---|---|---|
| [x] | Franja superior: pedidos para el 24 antes del 23, mantener refrigerado | todas las páginas (`layout.js`) |
| [x] | Menú: Pedí para las fiestas | `catalogo.html?cat=fiestas` |
| [x] | Menú: Pedí para la semana (desplegable) | encabezado |
| [x] | Boxes (para compartir) | `catalogo.html?cat=boxes` |
| [x] | Mercadito (armá tu box a medida) | `catalogo.html?cat=mercadito` |
| [x] | Mini Box (1 porción) | `catalogo.html?cat=minibox` |
| [x] | Finger Food | `catalogo.html?cat=finger` |
| [x] | Dulce / Hora del té | `catalogo.html?cat=dulce` |
| [x] | Gift cards y regalos empresariales | `regalos.html` |
| [x] | Cómo regenerar tu Eat Box | `regenerar.html` |
| [x] | Preguntas frecuentes (desplegable) | `faq.html` |
| [x] | FAQ: Somos Eat Box | `faq.html#somos` |
| [x] | FAQ: ¿Cómo calcular cantidades? | `faq.html#cantidades` |
| [x] | FAQ: Cómo comprar | `faq.html#como-comprar` |
| [x] | FAQ: Envíos | `envios.html` |
| [x] | FAQ: Horarios de entrega | `envios.html#horarios` |
| [x] | FAQ: Cómo regenerar tu box | `regenerar.html` |
| [x] | FAQ: Cambios y devoluciones / Botón de arrepentimiento | `cambios.html` |
| [x] | FAQ: Otras preguntas | `faq.html#otras` |
| [x] | Restricciones alimentarias: Celíacos (sin TACC) | `catalogo.html?diet=sintacc` |
| [x] | Restricciones alimentarias: Vegetarianos | `catalogo.html?diet=veg` |
| [x] | Enlace externo a EAT Catering / Eventos (eatcatering.com.ar) | encabezado y pie |
| [x] | Crear cuenta | `cuenta.html#registro` |
| [x] | Iniciar sesión | `cuenta.html#ingreso` |
| [x] | Ícono de carrito con contador | encabezado, todas las páginas |

## 2. Inicio

| Estado | Función | Dónde |
|---|---|---|
| [x] | Banners de fiestas ("Una mesa de fiestas a medida / Mercadito Fiestas" y "Una box fría y súper rica / Especial Fiestas") con "Ver más" | `index.html` |
| [x] | Tarjetas de categoría: Fiestas, Mercadito, Boxes, Dulce | `index.html` |
| [x] | Sección "Productos más recomendados" (16 productos) | `index.html` |
| [x] | Botón "Ver más detalles" por producto | `index.html` |
| [x] | Botón rápido "Agregar al carrito" con confirmación "¡Listo!" | `index.html`, `catalogo.html` |
| [x] | Precio visible en cada producto | todas las grillas |
| [x] | Leyenda "Pedila hoy, recibila a partir del…" | tarjetas de producto |
| [x] | Etiqueta "No disponible para las fiestas (23 y 30)" | catálogo y ficha |

## 3. Catálogo y ficha

| Estado | Función | Dónde |
|---|---|---|
| [x] | Listado por categoría con foto, nombre y precio | `catalogo.html` |
| [x] | Descripciones de categoría (Boxes, Mercadito, Mini Box, Finger Food, Dulce, Fiestas) | `catalogo.html` |
| [x] | Aviso Mini Box: entregas hasta el 19/12, no disponible para fiestas | `catalogo.html?cat=minibox` |
| [x] | Ficha: nombre, precio, galería, descripción, botón agregar | `producto.html` |
| [x] | Ficha: leyenda de cuotas sin interés (2 desde $600.000, 3 desde $1.000.000) | `producto.html` |
| [x] | Ficha: composición de la Box Fiestas | `producto.html?id=box-fiestas-8` |
| [x] | Ficha: conservación en heladera y enlace a regeneración | `producto.html` |
| [x] | Ficha: "Otras opciones" | `producto.html` |
| [x] | Gift cards Curioso, Gourmet, Experto, Epicúreo | `regalos.html` |
| [x] | Productos sin TACC (12) y vegetarianos (el catálogo de ejemplo muestra 12 sin TACC y 14 vegetarianos; el relevamiento indicaba 12 y 12, diferencia por revisar) | `catalogo.html?diet=` |

## 4. Carrito y compra

| Estado | Función | Dónde |
|---|---|---|
| [x] | Agregar, quitar y cambiar cantidades | `carrito.html` |
| [x] | Subtotal y total | `carrito.html` |
| [x] | Persistencia en localStorage | `cart.js` |
| [x] | Selección de fecha de entrega (calendario) | `carrito.html` paso 2 |
| [x] | Horario de corte 17:00 | `carrito.html`, `envios.html` |
| [x] | Cupón de descuento (uno por compra) | `carrito.html` |
| [x] | Datos de contacto y facturación (Factura A con razón social y CUIT) | `carrito.html` paso 2 |
| [x] | Dirección de entrega o Pick Up Point | `carrito.html` paso 2 |
| [x] | "Otra persona va a recibir/retirar el pedido" | `carrito.html` paso 2 |
| [x] | Notas del pedido | `carrito.html` paso 2 |
| [x] | Costo de envío por código postal | `carrito.html`, `envios.html` |
| [x] | Envío Express (franja acotada, con costo) | `carrito.html` paso 2 |
| [x] | Elección de medio de pago | `carrito.html` paso 3 |
| [x] | Confirmación de compra con número de pedido | `carrito.html` paso 4 |
| [x] | Guía "Cómo comprar" (10 pasos) | `faq.html#como-comprar` |
| [x] | Aviso de monto mínimo de compra ($200.000) | `carrito.html` |

## 5. Medios de pago

| Estado | Función | Dónde |
|---|---|---|
| [x] | Tarjetas de débito y crédito VISA, Mastercard y Amex | pie, `carrito.html`, `faq.html` |
| [x] | Mercado Pago | `carrito.html` |
| [x] | Transferencia bancaria (plazo de 24 hs) | `carrito.html` |
| [x] | Cuotas sin interés según monto | `carrito.html`, `producto.html` |

## 6. Envíos y horarios

| Estado | Función | Dónde |
|---|---|---|
| [x] | Pedidos antes de las 17:00 llegan al día siguiente según calendario | `envios.html` |
| [x] | Franja 12:00 a 22:00 | `envios.html` |
| [x] | Entregas de martes a sábado | `envios.html` |
| [x] | Envío a domicilio (CABA, Zona Norte, Oeste, Sur) | `envios.html` |
| [x] | Pick Up Point (Av. Belgrano 2453, martes a sábado 13 a 17 hs) | `envios.html` |
| [x] | Camión refrigerado | `envios.html` |
| [x] | Aviso por WhatsApp 15 minutos antes | `envios.html` |
| [x] | Qué pasa si no hay nadie (10 cuadras, 15 minutos, retiro al día siguiente de 9 a 18) | `envios.html` |
| [x] | ¿Puede recibir otra persona? | `envios.html`, `faq.html` |
| [x] | Servicio Express con costo adicional por WhatsApp | `envios.html` |

## 7. Políticas

| Estado | Función | Dónde |
|---|---|---|
| [x] | Cancelación / derecho de arrepentimiento hasta las 17:00 del día previo | `cambios.html` |
| [x] | Reprogramación hasta las 17:00 del día previo | `cambios.html` |
| [x] | Cambios de productos (cancelar y volver a comprar) | `cambios.html` |
| [x] | Agregados de productos (transferencia o link de Mercado Pago) | `cambios.html` |
| [x] | Reintegro por el mismo medio de pago | `cambios.html` |
| [x] | Inconvenientes con la compra: aviso dentro de 48 hs | `cambios.html` |
| [x] | Falta de stock | `cambios.html` |
| [x] | Validez de promociones | `cambios.html` |
| [x] | Botón de arrepentimiento (formulario) | `cambios.html` |
| [x] | Sin vajilla ni mozos | `faq.html` |
| [x] | No congelar, consumir dentro de 48 hs | `faq.html`, `regenerar.html` |

## 8. Contenido informativo

| Estado | Función | Dónde |
|---|---|---|
| [x] | Somos Eat Box (de los creadores de Eat Catering) | `faq.html#somos` |
| [x] | Cómo calcular cantidades: el sitio actual da pautas de bocados por persona y dos sugerencias para 10 comensales; la propuesta ofrece una calculadora con valores de ejemplo (10, 5 y 6 bocados) y un solo combo de ejemplo para 10 | `faq.html#cantidades` |
| [x] | Preguntas frecuentes completas | `faq.html` |
| [x] | Regeneración: Mini Box, Mercadito, Boxes, Dulce | `regenerar.html` |
| [x] | Instructivos por box: Deli, Evento, Finger Food, Rib, Salmón | `regenerar.html` |
| [x] | Aviso de precalentar el horno y tiempos aproximados | `regenerar.html` |
| [x] | Procesos auditados por bromatólogo y licenciado en seguridad e higiene | `faq.html`, ficha |

## 9. Contacto, redes y pie

| Estado | Función | Dónde |
|---|---|---|
| [x] | Botón "Hacé tu consulta, escribinos por WhatsApp" | encabezado de secciones, flotante, pie |
| [x] | WhatsApp +54 9 11 2469-6568 | pie, `faq.html`, `envios.html` |
| [x] | Teléfono 11 2469-6568 | pie |
| [x] | Email hola@eatbox.com.ar | pie |
| [x] | Dirección Av. Belgrano 2453, Don Torcuato | pie, `envios.html` |
| [x] | Instagram @eatbox.ar | pie |
| [x] | Boletín "¡Enterate de las novedades!" (email, nombre, cumpleaños) | `index.html`, pie |
| [x] | Pie con enlaces repetidos (Cómo comprar, Preguntas frecuentes, Cambios y devoluciones, Eat Catering) | todas |
| [x] | Copyright y crédito de plataforma | pie |
| [x] | Formulario de consulta de regalos corporativos | `regalos.html` |

## 10. Mejoras propuestas (no existen en el sitio actual)

| Estado | Mejora | Dónde |
|---|---|---|
| [x] | Buscador de productos (mejora propuesta) | encabezado, `catalogo.html` |
| [x] | Filtros por categoría (mejora propuesta) | `catalogo.html` |
| [x] | Filtros por restricción alimentaria (mejora propuesta) | `catalogo.html` |
| [x] | Política de privacidad con texto de ejemplo, Ley 25.326 (mejora propuesta) | `privacidad.html` |
| [x] | Aviso de consentimiento (mejora propuesta) | todas las páginas |
| [x] | Calculadora de cantidades interactiva (mejora propuesta) | `faq.html#cantidades` |
| [x] | Escena 3D, animaciones y modo liviano (mejora propuesta) | `index.html`, pie |
| [x] | Medición de eventos en consola, `tracking.js` (mejora propuesta) | todas |

## 11. Requisitos técnicos y de la propuesta

| Estado | Requisito | Dónde |
|---|---|---|
| [x] | Franja fija "Propuesta de rediseño elaborada por Data Analysis. No es el sitio oficial de Eat Box" | todas |
| [x] | `meta robots noindex` | todas las páginas |
| [x] | `prefers-reduced-motion` respetado | `styles.css`, `ui.js`, `scene.js` |
| [x] | Versión liviana para celulares lentos | `ui.js` |
| [x] | Sin CDN: tipografías y three.js dentro del repositorio | `assets/` |
| [x] | Sin logos, fotos ni textos largos copiados | `art.js` (visuales por código) |
| [x] | Publicación con GitHub Actions | `.github/workflows/pages.yml` |
