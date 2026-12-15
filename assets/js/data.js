/* Datos de ejemplo relevados de eatbox.com.ar el 15/12/2026.
   Los precios son de ejemplo y no representan una lista vigente. */
(function () {
  'use strict';
  var EB = (window.EB = window.EB || {});

  EB.INFO = {
    whatsapp: '5491124696568',
    whatsappLabel: '+54 9 11 2469-6568',
    telefono: '11 2469-6568',
    telefonoHref: 'tel:1124696568',
    email: 'hola@eatbox.com.ar',
    direccion: 'Av. Belgrano 2453, Don Torcuato',
    instagram: 'eatbox.ar',
    catering: 'https://www.eatcatering.com.ar/',
    corte: 17,
    entregaDesde: 12,
    entregaHasta: 22,
    minimo: 200000
  };

  EB.CATS = {
    fiestas: {
      nombre: 'Fiestas',
      menu: 'Pedí para las fiestas',
      titulo: 'Fiestas sin horno',
      texto: 'Una mesa fría y generosa para Navidad y Año Nuevo. Para tu box del 24, pedila para el 23 y guardala refrigerada hasta el día siguiente.',
      art: 'box'
    },
    boxes: {
      nombre: 'Boxes',
      menu: 'Boxes (para compartir)',
      titulo: 'Boxes',
      texto: 'Banquetes completos listos para servir. Para recibirla al día siguiente, pedila antes de las 17:00.',
      art: 'box'
    },
    mercadito: {
      nombre: 'Mercadito',
      menu: 'Mercadito (armá tu box a medida)',
      titulo: 'Mercadito',
      texto: 'Armá tu box a medida, pieza por pieza. Sumá lo que más te guste para tu mesa de fiestas.',
      art: 'bites'
    },
    minibox: {
      nombre: 'Mini Box',
      menu: 'Mini Box (1 porción)',
      titulo: 'Mini Box',
      texto: 'Viandas individuales para tus comidas de todos los días, listas en minutos con el microondas.',
      aviso: 'Entregas hasta el 19/12. No disponible para las fiestas (23 y 30).',
      art: 'tray'
    },
    finger: {
      nombre: 'Finger Food',
      menu: 'Finger Food',
      titulo: 'Finger Food',
      texto: 'Bocados calientes y fríos para recibir, brindar y picotear.',
      art: 'bites'
    },
    dulce: {
      nombre: 'Dulce / Hora del té',
      menu: 'Dulce / Hora del té',
      titulo: 'Dulce y hora del té',
      texto: 'La mesa dulce y los especiales para acompañar el té o cerrar la cena.',
      art: 'cake'
    },
    gift: {
      nombre: 'Gift cards y regalos',
      menu: 'Gift cards y regalos corporativos',
      titulo: 'Gift cards y regalos corporativos',
      texto: 'Para agasajar a clientes, colaboradores o partners, o para regalar algo rico.',
      art: 'gift'
    }
  };

  EB.DIETS = {
    sintacc: 'Sin TACC',
    veg: 'Vegetariana'
  };

  /* p(id, nombre, precio, categorias, dieta, arte, noFiestas)
     dieta: T = sin TACC, V = vegetariana. noFiestas: no disponible el 23 y el 30 */
  var P = [];
  function p(id, nombre, precio, cats, diet, art, nf, extra) {
    var o = { id: id, nombre: nombre, precio: precio, cats: cats.split(','), art: art || 'bites', nf: !!nf, sinTacc: /T/.test(diet || ''), veg: /V/.test(diet || '') };
    if (extra) for (var k in extra) o[k] = extra[k];
    P.push(o);
  }

  /* Fiestas y recomendados */
  p('box-fiestas-8', 'BOX FIESTAS (8 personas)', 730000, 'fiestas,boxes', '', 'box', 0, { rec: 1, desc: 'Una box fría para 8 personas pensada para no prender el horno: quesos, dips, ensaladas, carnes frías, tarta de salmón, postres y una botella de vino tinto.' });
  p('box-fiestas-12', 'BOX FIESTAS (12 personas)', 1050000, 'fiestas,boxes', '', 'box', 0, { rec: 1, desc: 'La versión grande de la Box Fiestas, para 12 personas. Misma idea: una mesa completa, fría y lista para servir.' });
  p('vitel-750', 'Nuestro Clásico Vittel Thone (750gr / 6 porciones aprox)', 155000, 'fiestas,mercadito', '', 'roast', 0, { rec: 1 });
  p('mesa-dulce-8', 'Mesa Dulce (8 personas)', 220000, 'fiestas,dulce', '', 'cake', 0, { rec: 1 });
  p('langostinos-cocktail', 'Langostinos Cocktail (400gr / 28u aprox)', 82000, 'fiestas,mercadito', '', 'fish', 0, { rec: 1 });
  p('solomillo-cerdo', 'Solomillo de Cerdo con Chutney de Mango (1,2kg / 9 porciones)', 130000, 'fiestas,mercadito', '', 'roast', 0, { rec: 1 });
  p('carre-cerdo', 'Carré de Cerdo con Ananá confitado (1,5kg / 12 porciones)', 185000, 'fiestas,mercadito', '', 'roast', 0, { rec: 1 });
  p('vitel-pollo', 'Vittel Thone de Pollo (400gr / 4 porciones aprox)', 60000, 'fiestas,mercadito', '', 'roast', 0, { rec: 1 });
  p('tarta-salmon', 'Tarta de Hojaldre con Salmón Curado (6 porciones)', 70000, 'fiestas,mercadito', '', 'tray', 0, { rec: 1 });
  p('matambre', 'Matambre de Ternera Arrollado (450 gr / 4 porciones aprox)', 85000, 'fiestas,mercadito', '', 'roast', 0, { rec: 1 });
  p('grageas', 'Grageas de Avellanas', 25000, 'fiestas,dulce', '', 'sweet', 0, { rec: 1 });
  p('lingote', 'Lingote de Chocolate y Avellanas (8 porciones)', 93000, 'fiestas,dulce', '', 'cake', 0, { rec: 1 });
  p('ensalada-rusa', 'Ensalada Rusa reversionada (1 kg / 8 porciones aprox)', 60000, 'fiestas,mercadito', '', 'salad', 0, { rec: 1 });
  p('macarons-navidenos', 'Macarons Navideños (12 unidades)', 40000, 'fiestas,dulce', '', 'sweet', 0, { rec: 1 });
  p('salmon-gravlax', 'Salmón Gravlax (300 gr)', 69500, 'mercadito', 'T', 'fish', 0, { rec: 1 });
  p('crocanteria', 'La Crocantería de EAT (24 unidades)', 121900, 'mercadito,finger', '', 'bites', 0, { rec: 1 });

  /* Boxes */
  p('deli-box', 'DELI Box (para 7 personas)', 514000, 'boxes', '', 'box');
  p('finger-food-box', 'Finger Food Box (para 8 personas)', 430000, 'boxes', '', 'box');
  p('evento-box', 'Evento Box (8 personas)', 430000, 'boxes', '', 'box');
  p('taco-party', 'TACO PARTY (12 unidades)', 103300, 'boxes', '', 'bites');
  p('rib-box', 'Rib Box (4 personas)', 346500, 'boxes', '', 'box', 1);
  p('pulled-pork', 'Pulled Pork Party (4 personas)', 86500, 'boxes', '', 'bites', 1);
  p('falafel-party', 'Falafel Party (12 pockets)', 82400, 'boxes', 'V', 'bites', 1);

  /* Mercadito y Finger Food */
  p('bunuelos-espinaca', 'Buñuelos de Espinaca (20 u)', 65900, 'mercadito,finger', 'V', 'bites');
  p('combo-best-seller', 'Combo Best Seller (55 unidades)', 181400, 'mercadito', '', 'bites');
  p('tablita-quesos', 'Tablita de Quesos y Tostaditas', 66500, 'mercadito', 'V', 'tray');
  p('picada-premium', 'Picada Premium con tostaditas (4 personas)', 74500, 'mercadito', '', 'tray');
  p('bohios-queso-azul', 'Bohios de Queso Azul con Chutney de Peras (20 u)', 52100, 'mercadito', 'V', 'bites');
  p('arancini', 'Arancini de Risotto (20 u)', 45400, 'mercadito', 'V', 'bites');
  p('langostinos-crispy', 'Langostinos Crispy con Curry Verde (15 u)', 74500, 'mercadito', '', 'fish');
  p('philos-salmon', 'Philos de Salmón (10 u)', 61300, 'mercadito,finger', '', 'bites');
  p('philos-queso', 'Philos de Queso y Cebolla (12 u)', 50800, 'mercadito,finger', '', 'bites');
  p('croquetas-hongos', 'Croquetas de Hongos (8 unidades)', 33500, 'mercadito', 'V', 'bites');
  p('croquetas-jamon', 'Croquetas de Jamón (8 unidades)', 33500, 'mercadito', '', 'bites');
  p('teriyaki-chicken', 'Teriyaki Chicken (8 u)', 46800, 'finger', '', 'bites');
  p('croque-monsieur', 'Croque Monsieur de Jamón, Queso, Bechamel & Parmesano (12 unidades)', 45400, 'finger', '', 'bites');
  p('fajitas-pollo', 'Fajitas de Pollo con queso Muzza, Cebolla & Morrones (12 unidades)', 61200, 'finger', '', 'bites');
  p('mini-milanesas', 'Mini Milanesas Party - de Lomo (12 u)', 84700, 'finger', '', 'bites', 1);
  p('empanaditas-humita', 'Empanaditas de Humita Ahumadas (12 unidades)', 40100, 'finger', '', 'bites');
  p('halloumi', 'Halloumi (6 unidades)', 34000, 'finger', 'TV', 'bites');
  p('empanaditas-souffle', 'Empanaditas Souffle de Queso y Kummel (12 unidades copetín)', 44000, 'finger', '', 'bites');
  p('empanaditas-pollo', 'Empanaditas de Pollo, Jengibre, Lima y Cilantro (12 unidades copetín)', 44000, 'finger', '', 'bites');
  p('empanaditas-carne', 'Empanaditas de Carne EAT (12 unidades copetín)', 44000, 'finger', '', 'bites');

  /* Dulce */
  p('mousse-chocolate', 'Mousse de Chocolate con Biscotti (6 porciones)', 59900, 'dulce', '', 'cake');
  p('sweet-fingers', 'Sweet Fingers (24 u)', 52100, 'dulce', '', 'sweet');
  p('petit-fours', 'Petit Fours Box (24 u)', 55900, 'dulce', '', 'sweet');
  p('torta-nuevo-milenio', 'Torta Nuevo Milenio de Chocolate (12 porciones)', 109900, 'dulce', '', 'cake');
  p('tiramisu', 'Tiramisú de EAT', 88400, 'dulce', '', 'cake');
  p('key-lime-pie', 'Key Lime Pie (8 porciones)', 90400, 'dulce', '', 'cake');
  p('rogel', 'Rogel (12 porciones)', 82500, 'dulce', '', 'cake');
  p('crumble-peras', 'Crumble de Peras (8 porciones)', 47300, 'dulce', '', 'cake');
  p('torta-banoffe', 'Torta Banoffe (8 porciones)', 48600, 'dulce', '', 'cake');
  p('torta-chocolate-belga', 'Torta de Chocolate Belga con Mascarpone', 84900, 'dulce', '', 'cake');
  p('alfacookies', 'Alfacookies de Chocolate y DDL (SIN TACC) 15 unidades', 35600, 'dulce', 'T', 'sweet');
  p('volcan-ddl', 'Volcán de dulce de leche con salsa de chocolate (4u)', 41500, 'dulce', '', 'cake');

  /* Mini Box (no disponibles para fiestas) */
  p('wok-lomo', 'Wok de Lomo con Arroz (1 porción)', 34700, 'minibox', '', 'tray', 1);
  p('wok-pollo', 'Wok de Pollo con Arroz (1 porción)', 33500, 'minibox', '', 'tray', 1);
  p('milhojas-lomo', 'Milhojas de Lomo con Papa Boulanger (1 porción)', 39300, 'minibox', '', 'tray', 1);
  p('mongolian-beef', 'Mongolian Beef (1 porción)', 34300, 'minibox', '', 'tray', 1);
  p('pad-thai', 'Pad Thai (1 porción)', 32500, 'minibox', '', 'tray', 1);
  p('peanut-chicken', 'Peanut butter chicken (1 porción)', 31400, 'minibox', '', 'tray', 1);
  p('cordero-ratatouille', 'Cordero con ratatouille (1 porción)', 38800, 'minibox', '', 'tray', 1);
  p('trucha-arancini', 'Bife de Trucha con Arancini (1 porción)', 40900, 'minibox', '', 'tray', 1);
  p('patamuslo-espinacas', 'Patamuslo de Pollo Asado con Espinacas a la Crema (1 porción)', 33700, 'minibox', '', 'tray', 1);
  p('curry-langostinos', 'Curry de Langostinos con Arroz Persa (1 porción)', 39300, 'minibox', '', 'tray', 1);
  p('bondiola-boniato', 'Bondiola con Puré de Boniato (1 porción)', 32100, 'minibox', '', 'tray', 1);
  p('pollo-limon', 'Pollo grillado con crema de limón + Tortilla de Espinaca (1 porción)', 34700, 'minibox', '', 'tray', 1);

  /* Gift cards */
  p('gift-curioso', 'Curioso Gift Card', 100000, 'gift', '', 'gift');
  p('gift-gourmet', 'Gourmet Gift Card', 150000, 'gift', '', 'gift');
  p('gift-experto', 'Experto Gift Card', 250000, 'gift', '', 'gift');
  p('gift-epicureo', 'Epicúreo Gift Card', 500000, 'gift', '', 'gift');

  /* Restricciones alimentarias (productos que figuran en esas listas) */
  p('tortilla-papas', 'Tortilla de Papas (8 porciones)', 42700, 'mercadito', 'TV', 'tray');
  p('papas-freddy', 'Papas Freddy (8 porciones)', 29500, 'mercadito', 'TV', 'tray');
  p('ensalada-caprese', 'Ensalada Caprese (1,2 kg)', 69100, 'mercadito', 'T', 'salad');
  p('ribs-x2', 'Ribs x 2 Unidades', 74500, 'mercadito', 'T', 'roast');
  p('trucha-ahumada', 'Trucha Arco Iris Ahumada Casera, Alioli de Lima y Jengibre (1 Penca)', 88800, 'mercadito', 'T', 'fish');
  p('salmon-relleno', 'Salmón Relleno con Hierbas, Temperito y Crema de Limón (1,2 kg de Salmón)', 182600, 'mercadito', 'T', 'fish');
  p('rolls-salmon', 'Rolls de Salmón con Salsa de Curry Verde (2 unidades)', 75800, 'mercadito', 'T', 'fish', 1);
  p('macarons-12', 'Macarons (12 unidades)', 45400, 'dulce', 'T', 'sweet', 1);
  p('torta-vasca', 'Torta Vasca con Confitura de Naranja', 91600, 'dulce', 'T', 'cake');
  p('tarta-rustica-cebolla', 'Tarta Rústica de Cebolla y Queso Parmesano (sin panceta - 6 porciones)', 59900, 'mercadito', 'V', 'tray');
  p('quiche-tomates', 'Quiche de Tomates Confit, Queso de Cabra, Cebolla Caramelizada y Tomillo (6 porciones)', 73000, 'mercadito', 'V', 'tray');
  p('trio-dips', 'Trío de "Dips" con Tostaditas', 42700, 'mercadito,finger', 'V', 'tray');
  p('bohios-espinaca', 'Bohios de Espinaca (12 u)', 40100, 'mercadito', 'V', 'bites', 1);
  p('borekas-queso', 'Borekas de Queso (12 u)', 51400, 'mercadito', 'V', 'bites');

  EB.PRODUCTS = P;
  EB.byId = {};
  P.forEach(function (x) {
    var m = /^(.*?)\s*\((.*)\)\s*$/.exec(x.nombre);
    x.titulo = m ? m[1] : x.nombre;
    x.medida = m ? m[2] : '';
    EB.byId[x.id] = x;
  });

  /* Composición de la Box Fiestas (resumen de la ficha relevada) */
  EB.BOX_FIESTAS_INCLUYE = [
    'Tabla de quesos: brie, azul y Lincoln',
    'Trío de dips: hummus, baba ganush y tzatziki',
    'Ensalada de endivias con aderezo de la casa',
    'Ensalada de tomates reliquia, burratinas y pesto de albahaca',
    'Solomillo de cerdo con chutney de mango',
    'Vitel toné de pollo con salsa gribiche',
    'Tarta de hojaldre con salmón curado, avellanas y uvas',
    'Pan de nuez y chapatis de parmesano y romero',
    'Macarons de chocolate y frambuesa (12 unidades)',
    'Cerezas patagónicas (1 kg)',
    'Lingote de chocolate y avellanas (8 porciones)',
    'Budín navideño',
    'Una botella de vino tinto'
  ];

  /* Zonas de envío. Costos de EJEMPLO: el sitio real los calcula en el carrito. */
  EB.ZONAS = [
    { nombre: 'CABA', desde: 1000, hasta: 1499, costo: 9500 },
    { nombre: 'Zona Norte', desde: 1600, hasta: 1699, costo: 12000 },
    { nombre: 'Zona Oeste', desde: 1700, hasta: 1799, costo: 16500 },
    { nombre: 'Zona Sur', desde: 1800, hasta: 1899, costo: 18000 }
  ];
  EB.EXPRESS_COSTO = 8000;

  /* Reglas de calendario de ejemplo (el calendario real no se pudo leer del sitio) */
  EB.CALENDARIO = {
    diasHabiles: [2, 3, 4, 5, 6],
    sinEntrega: ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'],
    sinMiniBox: ['2026-12-23', '2026-12-30']
  };

  EB.CUPONES = { DEMO10: 0.1 };

  EB.REGEN = {
    general: [
      'Precalentá el horno a la temperatura indicada para cada ítem. Los tiempos son aproximados y dependen del horno.',
      'Mantené todo en la heladera hasta el momento de consumir.',
      'Se recomienda consumir dentro de las 48 hs de recibido el pedido.',
      'Si congelás, la comida puede perder cualidades. No congelar pescados ni mariscos.',
      'Dentro de la box viene una carta con un código para escanear y ver cómo regenerar cada producto.'
    ],
    boxes: {
      'Deli Box': [
        ['Bohios de queso azul', 'Horno a 180 °C, placa apenas aceitada, 8 a 10 minutos.'],
        ['Tarta rústica', 'Horno a 180 °C, sobre placa, 15 minutos.'],
        ['Langostinos crispy con curry verde', 'Horno a 180 °C, 8 a 10 minutos. Pasar por papel absorbente. El curry no se calienta.'],
        ['Buñuelos de espinaca con alioli', 'Horno a 180 °C, 10 a 15 minutos. El alioli no se calienta.'],
        ['Ensalada caprese', 'Heladera hasta servir. Volcar el agua de la muzzarella, mezclar con tomates y albahaca, aderezar.'],
        ['Salmón gravlax', 'Heladera hasta servir, con cuñas de limón.'],
        ['Focaccia de papas, oliva y romero', 'Horno a 180 °C, 5 minutos.'],
        ['Rustic de chocolate', 'Horno a 180 °C, 5 minutos en el mismo recipiente. Desmoldar con cuidado y servir con la salsa fría.']
      ],
      'Evento Box': [
        ['Bohios de queso azul con chutney de peras', 'Horno a 180 °C, placa apenas aceitada, 8 a 10 minutos.'],
        ['Buñuelos de espinaca', 'Horno a 180 °C, 10 a 15 minutos. Servir con alioli sin calentar.'],
        ['Arancini de risotto', 'Horno a 180 °C, 8 a 10 minutos. Servir con alioli de tomate sin calentar.'],
        ['Fajitas de pollo', 'Horno a 180 °C, sin sacar el papel manteca, 5 a 10 minutos.'],
        ['Empanaditas de carne', 'Horno a 180 °C, placa apenas aceitada, 8 a 10 minutos.'],
        ['Philos de salmón', 'Horno a 180 °C, 5 a 10 minutos. La salsita verde no se calienta.']
      ],
      'Finger Food Box': [
        ['Philos de queso y cebolla', 'Horno a 180 °C, 5 a 10 minutos.'],
        ['Croque monsieur', 'Horno a 180 °C, placa apenas aceitada, 10 minutos.'],
        ['Empanaditas de pollo', 'Horno a 180 °C, 8 a 10 minutos.'],
        ['Teriyaki chicken', 'Horno a 180 °C, 10 minutos, sin dorar de más.'],
        ['Croquetas de jamón', 'Horno a 180 °C, 8 minutos.'],
        ['Trío de dips', 'Heladera hasta servir.']
      ],
      'Rib Box': [
        ['Ribs de cerdo con barbacoa', 'Horno a 180 °C. Sacar de la bolsa al vacío, pintar con barbacoa y calentar 20 a 25 minutos, pincelando cada 6.'],
        ['Papas Freddy', 'Horno a 180 °C, 15 a 20 minutos en el mismo recipiente de aluminio.'],
        ['Picada', 'Heladera hasta consumir.'],
        ['Volcanes de dulce de leche', 'Horno a 180 °C, 5 minutos en el mismo recipiente.']
      ],
      'Salmón Box': [
        ['Salmón rostizado relleno con hierbas', 'Horno a 180 °C. Sacar de la bolsa al vacío y cocinar 10 a 15 minutos según el punto deseado.'],
        ['Milhojas de papas', 'Horno a 180 °C, 10 minutos.'],
        ['Espinacas a la crema', 'Horno a 180 °C, 10 a 15 minutos en la bandeja de aluminio.'],
        ['Torta Nuevo Milenio', 'Heladera hasta consumir.']
      ]
    },
    listas: {
      'Mini Box': ['Wok de lomo con arroz', 'Wok de pollo con arroz', 'Bondiola con puré de boniato', 'Lasagna bolognesa clásica', 'Lasagna veggie', 'Locro', 'Goulash con spaetzle', 'Ñoquis de boniato con bondiola braseada', 'Milanesas de lomo con puré de papas', 'Roll de trucha con puré de zanahoria'],
      'Mercadito': ['Arancinis', 'Bohios de queso azul', 'Borekas de queso', 'Buñuelos de espinaca con alioli', 'Croquetas de hongos y de jamón', 'Empanaditas', 'Fajitas de pollo', 'Falafel Party', 'Halloumi', 'Langostinos crispy con curry verde', 'Philos de queso y de salmón', 'Ribs de cerdo con barbacoa', 'Salmón gravlax', 'Tarta rústica', 'Trucha arco iris ahumada'],
      'Dulce': ['Alfacookies', 'Crumble de peras', 'Key lime pie', 'Macarons', 'Mousse de chocolate', 'Petit fours', 'Rogel', 'Sweet fingers', 'Tiramisú', 'Torta banoffee', 'Torta Nuevo Milenio', 'Volcán de dulce de leche']
    }
  };
})();
