# Propuesta de rediseño de eatbox.com.ar

Propuesta de rediseño elaborada por **Data Analysis** para Eat Box. No es el sitio oficial de Eat Box: es una demostración estática que conserva todo lo que ofrece hoy el sitio (ver [FUNCIONES.md](FUNCIONES.md)) con un diseño nuevo, más movimiento y una capa de medición pensada para decidir con datos.

**Precios y contenido de ejemplo.** Los nombres de productos, categorías y precios se relevaron de eatbox.com.ar el **15/12/2026** y se usan como datos de ejemplo. Los costos de envío, el calendario de entregas y el cupón `DEMO10` son valores inventados para la demostración. No se copiaron logos, fotos ni textos largos del sitio real: todas las imágenes son ilustraciones generadas por código.

## Qué incluye

| Página | Archivo |
| --- | --- |
| Inicio (hero 3D, banners de fiestas, categorías, más recomendados, boletín) | `index.html` |
| Catálogo con buscador y filtros (categoría, sin TACC, vegetariana, disponibilidad 23 y 30) | `catalogo.html` |
| Ficha de producto | `producto.html?id=...` |
| Carrito y checkout simulado en 4 pasos | `carrito.html` |
| Preguntas frecuentes, calculadora de cantidades y cómo comprar | `faq.html` |
| Envíos y horarios de entrega, con calculadora de costo por código postal | `envios.html` |
| Cambios y devoluciones, con botón de arrepentimiento | `cambios.html` |
| Cómo regenerar tu box | `regenerar.html` |
| Gift cards y regalos corporativos, con formulario de consulta | `regalos.html` |
| Registro e inicio de sesión de ejemplo | `cuenta.html` |
| Política de privacidad de ejemplo | `privacidad.html` |

Mejoras propuestas respecto del sitio actual: buscador de productos, filtros por categoría y restricción alimentaria, política de privacidad con aviso de consentimiento (Ley 25.326) y modo liviano. El texto legal es de ejemplo y debe validarlo un profesional.

## Cómo verlo localmente

Es un sitio estático (HTML, CSS y JavaScript sin paso de compilación). Desde la raíz del repositorio:

```
python3 -m http.server 8000
```

y abrir `http://localhost:8000`. También funciona servido desde cualquier hosting estático.

## Carrito y checkout

- El carrito vive en `localStorage` (clave `eb_cart_v1`): agregar, quitar, cambiar cantidades, subtotal y total.
- El checkout es una simulación: datos de entrega, calendario con reglas de ejemplo (martes a sábado, corte 17:00, sin entrega 24/12, 25/12, 31/12 y 1/1, Mini Box sin entrega el 23 y 30), franja horaria, medio de pago y confirmación con número de pedido simulado.
- **No se procesan pagos reales ni se piden o guardan datos de tarjeta.** Las contraseñas de la página de cuenta tampoco se guardan.

## Animación, accesibilidad y rendimiento

- Capa de movimiento: titulares que suben palabra por palabra, aparición escalonada de bloques, parallax suave en imágenes grandes, cinta editorial que se acelera con el scroll, encabezado que se compacta, barra de progreso de lectura y botones con barrido de color.
- Escena 3D en el hero con three.js (caja que se abre con bocados orbitando). Se carga solo cuando hay lugar y capacidad.
- `prefers-reduced-motion`: se desactivan escena 3D, cinta en movimiento, inclinación, efectos de aparición y autoplay del carrusel.
- **Modo liviano**: se activa solo con ahorro de datos, conexión 2g/3g, poca memoria o pocos núcleos, o a mano con el botón "Modo liviano" del pie (también con `?lite=1`). Quita el 3D y los efectos, y deja el sitio en HTML, CSS y SVG.
- Sin CDN: tipografías, three.js y todo el código están en el repositorio.
- Contraste de texto de al menos 4.5:1, objetivos táctiles de 44 px o más, foco visible, navegación por teclado, regiones `aria-live` para el carrito y los pasos. Diseñado primero para celular y probado en iPad y escritorio.

## Librerías incluidas

| Librería | Uso | Licencia |
| --- | --- | --- |
| three.js 0.187 (solo las clases usadas, minificado) en `assets/vendor/three-lite.min.js` | escena 3D del hero | MIT, ver `assets/vendor/three.LICENSE.txt` |
| Cormorant Garamond e Instrument Sans (variables, latin) en `assets/fonts/` | tipografía de títulos y de texto | SIL OFL 1.1, licencias junto a las fuentes |

`three-lite.min.js` se generó una sola vez con esbuild a partir del paquete npm `three`; el sitio en sí no requiere ningún build.

## Medición y plan de medición

`assets/js/tracking.js` define y registra los eventos en la **consola del navegador** (y en `sessionStorage` para el panel de demostración del pie). **No envía datos a ningún servidor**: el único punto de salida es `enviar()`, que hoy solo escribe en consola. Si la persona rechaza la medición en el aviso de consentimiento, no se registra nada.

| Evento | Qué pregunta responde | Qué decisión permite tomar |
| --- | --- | --- |
| `ver_producto` | ¿Qué productos despiertan interés antes de la compra? | Qué productos destacar en portada y cuáles necesitan mejor foto o descripción. |
| `agregar_al_carrito` | ¿Qué se agrega, desde dónde (tarjeta, ficha, combo) y a qué hora? | Cuál es el recorrido que más convierte y dónde conviene poner el botón rápido. |
| `quitar_del_carrito` | ¿Qué productos se descartan después de agregarse? | Detectar precios o cantidades que frenan la compra y ajustar el combo o la sugerencia. |
| `inicio_checkout` | ¿Cuántos carritos pasan a comprar? | Medir la tasa carrito a checkout y decidir si el carrito necesita más claridad (por ejemplo, el monto mínimo). |
| `abandono_checkout` | ¿En qué paso se van? | Decidir qué paso simplificar (calendario, código postal, pago) o qué recordatorio enviar. |
| `eleccion_medio_pago` | ¿Qué medio y cuántas cuotas prefieren? | Priorizar promociones por medio de pago y evaluar si ofrecer más cuotas. |
| `envio_consulta_corporativa` | ¿Hay demanda de regalos corporativos y de qué tamaño? | Decidir cuánto invertir en la oferta B2B y qué rango de cantidades armar como paquete. |
| `clic_whatsapp` | ¿Desde qué pantalla se consulta por WhatsApp? | Qué página tiene dudas sin resolver y requiere más información, y dónde ubicar el botón. |
| `suscripcion_boletin` | ¿Cuántas visitas dejan su email y desde dónde? | Decidir el momento y el mensaje del formulario y proyectar la lista de novedades. |
| `profundidad_scroll` | ¿Cuánto se lee de cada página (25, 50, 75, 100 %)? | Reordenar secciones: lo importante debe estar antes del punto donde la mayoría deja de bajar. |
| `checkout_completado` (complemento) | ¿Cuántas compras se completan? | Cierra el embudo y permite calcular la conversión y el abandono real. |

Los eventos no llevan datos personales (nombre, email, teléfono ni dirección). Para medir de verdad habría que conectar `enviar()` a una herramienta de analítica, con el consentimiento ya implementado.

## Relevamiento y lo que no se pudo leer

El detalle está en [FUNCIONES.md](FUNCIONES.md). En resumen, no se pudieron leer el carrito real (`/comprar/`), el registro ni el inicio de sesión (se renderizan con JavaScript), el calendario real de entregas, los costos de envío por código postal, la pasarela de pago ni los instructivos individuales de Mercadito y Dulce. Esas partes se reemplazaron por ejemplos coherentes con lo que sí se leyó y no se inventaron datos del sitio real.

Discrepancia detectada en el sitio actual: las páginas de envíos y horarios indican la franja de 12:00 a 22:00, mientras que la guía "Cómo comprar" y la de cambios mencionan de 14:00 a 21:00. La propuesta usa 12:00 a 22:00. Conviene confirmarlo con Eat Box.

## Publicación

El sitio se publica con GitHub Pages mediante la acción `.github/workflows/pages.yml`, que arma un paquete con las páginas y `assets/` y lo despliega cuando hay cambios en `main`. La propuesta lleva una franja fija visible ("Propuesta de rediseño elaborada por Data Analysis. No es el sitio oficial de Eat Box") y `noindex` en todas las páginas.
