'use strict';
// Tabla de alimentos y lectura de frases («dos huevos fritos y una cerveza») sin conexión ni clave.
// nombre|kcal|proteínas|hidratos|grasas por 100 g|ración en g|una unidad en g|otras formas de decirlo
// Son valores medios orientativos. La unidad se usa con «dos…», «tres…»; si falta, vale la ración.
const FOODS = `Aceite de oliva|884|0|0|100|10||aceite;chorro aceite;chorrito aceite
Aceitunas|145|1|4|15|30|4|oliva
Aguacate|160|2|8.5|14.7|80|150|guacamole
Agua|0|0|0|0|200||agua con gas;agua mineral
Albóndigas en salsa|200|13|8|13|200|35|albondiga
Alcachofas|47|3.3|10.5|0.2|120|100|
Alitas de pollo fritas|290|25|5|19|150|40|alita;alita pollo
Almendras|579|21|22|50|25|1.2|
Anacardos|553|18|30|44|25|1.5|
Arroz blanco cocido|130|2.7|28|0.3|180||arroz;arroz blanco;arroz hervido
Arroz con leche|140|3.5|23|3.5|180||
Arroz integral cocido|123|2.7|25.6|1|180||arroz integral
Arroz tres delicias|165|5|26|4.5|250||arroz frito;arroz chino
Atún a la plancha|150|28|0|4|150||atun plancha;filete atun
Atún en aceite escurrido|198|29|0|8|60||atun;atun en aceite;lata atun;latita atun;atun lata
Atún al natural|110|25|0|1|60||atun natural
Avena|375|13|60|7|40||copo avena;porridge;gacha
Azúcar|400|0|100|0|8||
Bacalao|95|20|0|1|150||
Bacon|420|25|1|35|30|10|beicon;panceta;tocino
Batido de chocolate|80|3.2|12|2|200||batido;cacaolat
Batido de proteínas|380|78|7|5|30||proteina polvo;scoop proteina;batido proteina
Berenjena|25|1|6|0.2|150||
Bocadillo de jamón|270|14|32|9|200||bocadillo jamon;bocata jamon;bocadillo jamon serrano;bocata jamon serrano;bocadillo jamon con tomate
Bocadillo de tortilla|230|8|28|9.5|250||bocadillo tortilla;bocata tortilla;pincho tortilla con pan
Bocadillo de lomo con queso|265|16|26|11|230||bocadillo lomo;bocata lomo;bocadillo lomo con queso;bocadillo lomo y queso
Bocadillo|260|11|31|10|200||bocata
Bollo o bizcocho|390|6|50|18|70||bizcocho;bollo;magdalena;muffin;sobao;pastelito
Boniato|90|2|20.7|0.2|200||batata
Boquerones en vinagre|140|18|1|7|60||boqueron;boqueron en vinagre;anchoa
Brócoli cocido|35|2.4|7|0.4|150||brocoli;brecol
Buñuelos|350|6|42|17|60|20|
Burrito|210|10|24|8|250||fajita;wrap;durum
Cacahuetes|567|26|16|49|25|1|crema cacahuete;mantequilla cacahuete;frutos secos;fruto seco
Cacao en polvo|380|6|78|3.5|15||colacao;cola cao;nesquik;cacao
Café con leche|38|2|3|2|200||cafe leche;capuchino;cappuccino;latte
Café cortado|25|1.3|2|1.3|60||cortado
Café solo|2|0.1|0|0|60||cafe;cafe solo;cafe americano;espresso;expreso;cafe negro
Calabacín|17|1.2|3.1|0.3|200||
Calabaza|26|1|6.5|0.1|200||
Calamares a la romana|230|13|16|12.5|150||calamar;calamar frito;calamar romana;raba;chipiron
Caldo|15|1.5|1|0.5|250||consome;caldo pollo
Callos|140|12|3|9|250||
Canelones|150|7.5|13|7.5|300||canelon
Cebolla|40|1.1|9.3|0.1|60||
Cerdo, lomo a la plancha|180|27|0|8|130||lomo;lomo cerdo;cinta lomo;cerdo;filete cerdo;lomo plancha;solomillo cerdo
Cerdo, chuleta|240|25|0|15|150||chuleta;chuleta cerdo;costilla;costilla cerdo;secreto;presa iberica
Cereales de desayuno|380|7|83|2|40||cereal;corn flakes
Cerezas|60|1|15|0.2|150|8|
Cerveza|43|0.5|3.6|0|330||birra;jarra cerveza
Cerveza sin alcohol|22|0.3|5|0|330||cerveza 0;cerveza sin;cerveza 00;cerveza cero
Champiñones|28|3.1|3.3|0.5|120||champinon;seta
Chocolate con leche|540|7.5|58|31|20||chocolate;chocolatina;bombon
Chocolate negro|560|7|46|39|20||
Chocolate a la taza|100|3.5|15|3|200||chocolate caliente;taza chocolate
Chorizo|455|24|2|38|30||fuet;salchichon;salami
Churros|360|5|45|18|100|25|porra
Cocido madrileño|140|9|11|6.5|400||cocido madrileno;cocido completo;puchero
Coliflor|23|1.8|4.1|0.5|150||
Cordero asado|250|25|0|16.5|180||cordero;chuletilla cordero
Cous cous|112|3.8|23|0.2|180||cuscus;couscous
Crema de verduras|45|1.2|5.5|2|250||crema verdura;crema calabacin;crema calabaza;pure verdura;crema calabaza y zanahoria
Croissant|406|8|45|21|60||cruasan;croasan;curasan;napolitana;palmera
Croquetas|240|8|22|13|120|30|
Donut|420|5|48|23|55||donut glaseado;dona;berlina
Dorada|130|20|0|5.5|180||lubina;dorada horno;dorada plancha
Empanada gallega|270|9|28|13.5|150||empanada;empanada atun
Empanadilla|290|8|28|16|120|40|
Ensalada César|190|10|7|13.5|250||ensalada cesar
Ensalada verde sin aliñar|17|1.2|3|0.2|120||ensalada;lechuga;ensalada verde;ensalada mixta;canonigo;rucula
Ensaladilla rusa|190|4|9|15.5|180||ensaladilla
Pasta cocida|158|5.8|31|0.9|200||espagueti;espagueti cocido;pasta;macarron;tallarin;fideo;raviolis;noodle
Espaguetis a la boloñesa|150|7.5|18|5|300||espagueti bolonesa;macarron bolonesa;pasta bolonesa;espagueti con carne;macarron con carne;pasta con carne;macarron con chorizo;macarron con tomate y carne
Espaguetis a la carbonara|210|8|22|10|300||espagueti carbonara;pasta carbonara;macarron carbonara
Espárragos|22|2.3|3.5|0.2|100|20|
Espinacas|25|2.9|2.5|0.5|150||acelga
Fabada|165|8.5|12|9|350||fabada asturiana;faba
Flan|145|4.5|22|4|110||natilla;crema catalana
Fresas|33|0.7|7.7|0.3|150|15|freson
Galletas|470|6.5|68|19|30|7|
Gambas a la plancha|100|22|0|1.2|120|10|gamba;langostino;gamba plancha
Gambas al ajillo|190|17|1|13|150||gamba ajillo
Garbanzos cocidos|164|8.9|27|2.6|200||garbanzo;potaje
Gazpacho|45|0.8|3.5|3|250||
Gelatina|60|1.3|14|0|100||
Gofre|330|7|42|15|80||tortita;crepe;tortita americana
Guisantes|81|5.4|14.5|0.4|150||
Guiso de carne|130|12|6|6.5|300||guiso;estofado;estofado ternera;carne guisada;ternera guisada;carne con patata;patata con carne;patata guisada
Hamburguesa completa|250|13|22|12|220||hamburguesa;burguer;burger;hamburguesa con queso;big mac;hamburguesa completa con queso;cheeseburger
Hamburguesa, solo la carne|245|22|1|17|120||carne hamburguesa;hamburguesa sin pan
Helado|207|3.5|24|11|100|70|bola helado
Hígado|165|26|4|5|130||
Huevo cocido|155|13|1.1|11|60||huevo;huevo duro;huevo plancha;huevo poche;huevo pasado por agua
Huevo frito|196|14|0.8|15|60||
Huevos revueltos|165|11|1.5|13|130|65|huevo revuelto;revuelto
Huevos rotos con jamón|210|9|15|13|300||huevo roto;huevo roto con jamon
Hummus|230|7.5|15|16|60||humus
Infusión o té|1|0|0.2|0|200||te;infusion;manzanilla;te verde;poleo;te rojo
Jamón ibérico|320|32|0|21|40||jamon iberico;jamon bellota
Jamón serrano|240|31|0|13|40||jamon;cecina;lomo embuchado
Jamón york|110|18|1.5|3.5|40||jamon cocido;fiambre pavo;pavo loncha;jamon dulce
Judías blancas cocidas|127|8.7|22.8|0.5|200||judia blanca;alubia;judia;judia pinta;frijol
Judías verdes|35|1.9|7.9|0.2|200||judia verde
Kebab|215|13|18|10|300||doner;doner kebab;shawarma
Ketchup|110|1.2|26|0.1|15||
Kiwi|61|1.1|14.7|0.5|80||
Lasaña|150|8.5|12|7.5|300||lasana;lasana carne
Leche desnatada|35|3.4|5|0.1|200||
Leche entera|62|3.2|4.7|3.5|200||
Leche semidesnatada|46|3.3|4.8|1.6|200||leche;leche semi;kefir
Leche condensada|325|8|55|8.5|20||
Lentejas cocidas|116|9|20|0.4|200||
Lentejas estofadas|120|7|14|4|300||lenteja;lenteja guisada;lenteja con verdura
Lentejas con chorizo|145|8|14|6.5|300||
Maíz dulce|90|3|18|1.3|60||maiz
Mandarina|53|0.8|13.3|0.3|80||clementina
Mango|60|0.8|15|0.4|150||papaya
Mantequilla|740|0.8|0.6|82|10||margarina
Manzana|52|0.3|14|0.2|180||
Mayonesa|700|1|2|76|15||alioli;mahonesa
Mejillones|120|18|5|3|120|8|almeja;berberecho
Melocotón|40|0.9|9.5|0.3|150||nectarina;albaricoque;paraguayo
Melón|34|0.8|8.2|0.2|200||
Merluza a la plancha|90|18|0|2|150||merluza;pescado;pescado blanco;lenguado;gallo;pescadilla;merluza plancha;merluza horno;pescado plancha;pescado horno;rape;emperador
Merluza rebozada|190|14|11|10|150||merluza romana;merluza rebozada;pescado rebozado;pescado frito;pescaito frito;merluza frita;varita merluza;varita pescado
Mermelada|250|0.4|62|0.1|20||
Miel|304|0.3|82|0|15||
Migas|290|8|32|14.5|200||
Morcilla|380|14|18|28|50||
Muesli|380|10|64|9|45||granola
Naranja|47|0.9|12|0.1|180||pomelo
Nata|340|2|3|35|20||
Nueces|654|15|14|65|25|4|
Paella mixta|155|8|19|5|300||paella;arroz marinera;arroz con marisco;arroz negro;arroz caldoso;arroz horno
Pan blanco|265|9|49|3.2|50|40|pan;baguette;pan molde;bollito pan;pan barra;chapata
Pan integral|247|13|41|3.4|50|40|
Pan tostado o tostada|290|9.5|54|3.5|40||tostada;pan tostado;biscote
Pasta integral cocida|140|5.5|27|1.2|200||pasta integral;espagueti integral;macarron integral
Patatas asadas|95|2.5|21|0.1|200||patata asada;patata horno;patata
Patatas bravas|210|3|24|11.5|200||patata brava;brava
Patatas chips|540|6|52|34|40||patata bolsa;patata chip;bolsa patata;nacho;dorito;snack
Patatas cocidas|87|1.9|20|0.1|200||patata hervida
Patatas fritas|312|3.4|41|15|120||patata frita
Pavo a la plancha|140|29|0|2.5|150||pavo;pechuga pavo;filete pavo
Pechuga de pollo a la plancha|165|31|0|3.6|150||pollo;pechuga;pechuga pollo;filete pollo;pollo plancha;pollo cocido;pechuga plancha;tacos pollo
Pepino|15|0.7|3.6|0.1|100||
Pera|57|0.4|15|0.1|170||
Pescado azul|180|20|0|11|150||sardina;caballa;jurel
Pimiento|28|1|6|0.3|100||pimiento asado;piquillo;pimiento frito
Piña|50|0.5|13|0.1|150||pina
Pipas|585|21|20|51|30||pipa girasol
Pisto|75|1.3|6|5|200||ratatouille;verdura;verdura plancha;menestra;parrillada verdura;verdura cocida;salteado verdura
Pizza|266|11|33|10|250|350|pizza cuatro queso;pizza 4 queso
Plátano|89|1.1|23|0.3|120||banana
Pollo al curry|150|13|6|8|250||curry
Pollo asado|210|26|0|12|200||pollo horno;muslo pollo;muslo;contramuslo;pollo asado con patata
Pollo empanado|250|18|15|13|150||pechuga empanada;pollo frito;pollo rebozado;nugget;filete empanado;escalope;milanesa;san jacobo;cachopo;pechuga pollo empanada;filete pollo empanado
Puré de patatas|105|2|15|4|200||pure patata;pure
Pulpo a la gallega|160|20|3|7.5|150||pulpo
Queso curado|400|25|1|33|30||queso;queso manchego;queso semicurado;parmesano;queso rallado
Queso en lonchas|300|20|3|23|25||queso loncha;loncha queso;mozzarella;queso cabra;queso tierno;queso havarti
Queso crema|240|6|4|22|25||philadelphia;queso untar;quesito
Queso fresco|175|12|3|13|60||queso burgos
Queso fresco batido 0 %|50|8|4|0.2|125||queso batido;skyr;queso fresco batido;requeson
Quinoa cocida|120|4.4|21|1.9|180||quinoa
Refresco de cola|42|0|10.6|0|330||coca cola;cocacola;coca;pepsi;refresco;fanta;sprite;aquarius;nestea;tonica;coca-cola
Refresco sin azúcar|0.5|0|0|0|330||coca cola zero;cocacola zero;coca cola light;coca cola cero;cocacola cero;cocacola light;coca cola sin azucar;cocacola sin azucar;refresco light;refresco zero;refresco sin azucar;pepsi max
Ron, ginebra o whisky|230|0|0|0|50||ron;ginebra;whisky;vodka;chupito;licor
Cubata o combinado|85|0|7|0|300||cubata;gintonic;gin tonic;combinado;mojito;copa
Salchicha Frankfurt|280|12|3|25|80|40|salchicha;frankfurt
Perrito caliente|265|10|24|14|150||perrito;hot dog
Salmón a la plancha|206|22|0|13|150||salmon;salmon plancha;salmon horno
Salmón ahumado|170|22|0.5|9|50||
Salmorejo|120|2.5|9|8.5|250||
Salsa de tomate|75|1.5|9|3.5|60||tomate frito;salsa tomate;salsa
Sándwich mixto|270|14|26|12|150||sandwich;sandwich mixto;bikini;sandwich jamon y queso;sandwich pavo
Sandía|30|0.6|7.6|0.2|250||
Sepia a la plancha|100|18|1|2.5|150||sepia;calamar plancha;chipiron plancha
Solomillo de ternera|170|27|0|6.5|180||solomillo;buey
Filete de ternera|190|27|0|9|150||ternera;filete;bistec;carne;entrecot;chuleton;carne plancha;redondo ternera;carne picada
Sopa de fideos|45|2|7|1|300||sopa;sopa pollo;sopa verdura
Sushi|145|5|26|2.5|200|25|maki;nigiri
Tacos mexicanos|210|11|20|9.5|200|90|taco
Tarta|350|5|40|19|110||tarta queso;tarta chocolate;pastel;brownie;tiramisu
Tofu|120|12.5|2.5|7|120||tempeh
Tomate|18|0.9|3.9|0.2|150|120|tomate rallado;tomate natural
Torrija|250|6|32|10.5|100||
Tortilla de patatas|195|6.5|13|13|150||tortilla;tortilla patata;tortilla espanola;pincho tortilla;pincho tortilla patata
Tortilla francesa|180|12.5|1|14|120||tortilla atun;tortilla queso;tortilla jamon;tortilla 2 huevo;omelette
Tortilla de trigo|305|8|50|7.5|40||tortilla maiz;tortilla mexicana
Turrón|520|12|45|33|30||mazapan;polvoron;mantecado
Uvas|69|0.7|18|0.2|150|6|uva
Pasas o dátiles|290|2.5|70|0.4|30|8|pasa;datil
Bebida de avena|45|0.8|7.5|1.3|200||leche avena;leche arroz
Bebida de soja|40|3.2|2.5|1.8|200||leche soja;leche almendra
Vinagre|20|0|0.5|0|10||vinagre modena
Vino blanco|80|0.1|2.5|0|150||cava;champan;sidra
Vino tinto|85|0.1|2.6|0|150||vino;vino rosado;tinto
Tinto de verano|60|0|7|0|300||sangria;tinto verano;tinto con limon
Yogur natural|61|3.5|4.7|3.3|125||yogur;yogurt;yogurt natural
Yogur desnatado|42|4.3|5.5|0.2|125||yogur 0;yogurt desnatado;yogur sin grasa
Yogur de sabores|85|3.2|13|2.4|125||yogur sabor;yogur fresa;yogur limon;actimel;petit suisse
Yogur griego|97|9|3.6|5|125||yogurt griego
Zanahoria|41|0.9|9.6|0.2|80||
Zumo de naranja|45|0.7|10.4|0.2|200||zumo;jugo;zumo pina;zumo manzana;zumo melocoton;zumo naranja natural;zumo fruta`.split('\n').map(l => { const [n, k, p, h, g, r, u, a] = l.split('|'); return {n, k: +k, p: +p, h: +h, g: +g, r: +r, u: +u || +r, a: a ? a.split(';') : []}; }).sort((a, b) => a.n.localeCompare(b.n, 'es'));

const leer = (() => {
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Raíz sencilla: iguala singular y plural (tomate/tomates, nuez/nueces, pan/panes).
  const stem = w => w.length < 4 && w !== 'tes' ? w : w.replace(/s$/, '').replace(/z$/, 'c').replace(/e$/, '');
  const set = s => new Set(s.split(' '));
  const LINK = set('de del la el los las a al');
  const NUM = {un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, doce: 12, veinte: 20, medio: .5, media: .5, cuarto: .25, cuartos: .25};
  const MASS = {g: 1, gr: 1, grs: 1, gramo: 1, gramos: 1, ml: 1, mililitros: 1, cc: 1, cl: 10, kg: 1000, kilo: 1000, kilos: 1000, l: 1000, litro: 1000, litros: 1000};
  // Medidas caseras: gramos fijos; 'r' es la ración del alimento y 'u' una unidad.
  const UNIT = {plato: 'r', racion: 'r', porcion: 'r', bol: 'r', cuenco: 'r', trozo: 'r', lata: 'r', latita: 'r', bote: 'r', tarrina: 'r', bolsa: 'r', jarra: 500, pieza: 'u', unidad: 'u', bola: 'u', vaso: 200, vasito: 100, taza: 200, tacita: 100, copa: 150, botella: 'r', botellin: 200, botellita: 200, quinto: 200, tercio: 330, cana: 200, cucharada: 12, cucharadita: 5, cucharita: 5, cuchara: 12, chorro: 10, chorrito: 5, rebanada: 35, loncha: 20, lonchita: 15, rodaja: 20, onza: 10, punado: 25, punadito: 15, barra: 250, tapa: 80, pincho: 80, tableta: 100, cazo: 120, filete: 'r', lomo: 'r', ensalada: 'r', carne: 'r', chuleta: 'r', taco: 'r', taquito: 'r', paquete: 'r'};
  const SIZE = {grande: 1.35, enorme: 1.6, generoso: 1.35, generosa: 1.35, pequeno: .7, pequena: .7, mediano: 1, mediana: 1};
  const SKIP = set('he hemos ha me nos mi comido tomado cenado desayunado merendado almorzado bebido comi tome cene desayune merende almorce comer tomar hoy ayer esta manana tarde noche mediodia luego despues antes tambien ademas primero segundo postre para desayunar cenar merendar almorzar desayuno comida cena merienda almuerzo su sus se lo que fue era habia unos unas algo mas muy poquito bien plancha horno hervido hervida cocido cocida cocidos asado asada vapor casero casera natural fresco fresca solo sola entero entera caliente frio fria crudo cruda aprox aproximadamente unas cada como por del salteado salteada guisado guisada ali alinada alinado variado variada mixta mixto en i e pues sal pimienta ajo limon especias oregano perejil restaurante casa normal maria sopera soperas postre x');
  const SEP = set('y con , mas e ni');
  const FRY = /^(frit|rebozad|empanad)/;

  const tokens = s => {
    const out = []; let de = false;
    const t = plain(s).replace(/(\d)[.,](\d)/g, '$1·$2').replace(/\bx(\d)/g, ' $1').replace(/½/g, ' 1/2 ').replace(/¼/g, ' 1/4 ').replace(/(\d)([a-z])/g, '$1 $2').replace(/[\n;+.()]/g, ' , ').replace(/,/g, ' , ');
    for (const w of t.split(/[^a-z0-9·/,]+/).filter(Boolean)) {
      if (LINK.has(w)) { if (w[0] === 'd') de = true; continue; }
      out.push({w, s: stem(w), de}); de = false;
    }
    return out;
  };
  const key = s => tokens(s).map(t => t.s).join(' ');
  const DIC = new Map(); let MAX = 1;
  const put = (k, f) => { if (!DIC.has(k)) { DIC.set(k, f); MAX = Math.max(MAX, k.split(' ').length); } };
  for (const f of FOODS) put(key(f.n), f);
  for (const f of FOODS) for (const a of f.a) put(key(a), f);

  const match = (T, i) => { for (let n = Math.min(MAX, T.length - i); n; n--) { const f = DIC.get(T.slice(i, i + n).map(t => t.s).join(' ')); if (f) return {f, n}; } };
  const number = w => { if (Object.hasOwn(NUM, w)) return NUM[w]; const m = /^(\d+)\/(\d+)$/.exec(w); if (m) return +m[2] ? m[1] / m[2] : undefined; return /^\d+(·\d+)?$/.test(w) ? +w.replace('·', '.') : undefined; };
  const unit = t => Object.hasOwn(UNIT, t.w) ? UNIT[t.w] : UNIT[Object.keys(UNIT).find(u => stem(u) === t.s)];

  // Devuelve {items, no}: alimentos con gramos y calorías, y las palabras que no se han entendido.
  return text => {
    const T = tokens(text), items = [], no = []; let qty, mass, un, size = 1, neg = false, sep = true, bad = [];
    const reset = () => { qty = mass = un = undefined; size = 1; };
    const flush = () => { if (bad.length) no.push(bad.join(' ')); bad = []; };
    const grams = f => mass ?? (qty ?? 1) * (un === undefined ? (qty === undefined ? f.r : f.u) : un === 'r' ? f.r : un === 'u' ? f.u : un) * size;
    const last = () => items.at(-1), BEER = set('cana canas tercio tercios quinto quintos botellin botellines jarra jarras');
    let beer = false;
    const end = () => { // cantidad suelta: «una caña», «huevos cocidos 2»
      if (beer && un !== undefined) { const f = DIC.get('cerveza') || DIC.get('cervec'); items.push({f, q: grams(f), one: un}); }
      else if (qty !== undefined && un === undefined && last() && !last().set && !last().n && !sep) { last().q = qty * last().f.u; last().set = true; }
      beer = false;
    };
    for (let i = 0; i < T.length; i++) {
      const {w} = T[i];
      if (w === 'sin') { neg = true; continue; }
      // «y medio»: se suma a lo anterior
      if (w === 'y' && /^medi[oa]$/.test(T[i + 1]?.w) && last() && (!T[i + 2] || SEP.has(T[i + 2].w))) { const l = last(); l.q += l.one / 2; i++; continue; }
      const m = match(T, i), v = number(w);
      if (m && !(unit(T[i]) !== undefined && m.n === 1 && T[i + 1]?.de && match(T, i + 1))) {
        flush(); beer = false; const det = T[i].de && !sep && last() && qty === undefined && mass === undefined && un === undefined; i += m.n - 1;
        if (det) { neg = false; continue; } // «helado de chocolate»: el sabor no se suma
        if (last()?.f === m.f && qty === undefined && mass === undefined) { neg = false; sep = false; continue; }
        if (!neg) { const q = grams(m.f); items.push({f: m.f, q, one: q / (qty || 1), set: mass !== undefined, n: qty}); }
        neg = false; sep = false; reset(); continue;
      }
      if (v !== undefined) {
        flush(); const u = T[i + 1];
        if (u && Object.hasOwn(MASS, u.w)) {
          let g = v * MASS[u.w], j = i + 2;
          if (T[j]?.w === 'y' && /^medi[oa]$/.test(T[j + 1]?.w)) { g += MASS[u.w] / 2; j += 2; }
          const l = last(), next = T[j] && match(T, j);
          if (l && !l.set && !T[j]?.de && (!sep || !next)) { l.q = g; l.set = true; } else mass = g;
          i = j - 1;
        } else if (T[i].de && !sep && last() && u && match(T, i + 1)) i += match(T, i + 1).n; // «pizza de 4 quesos»
        else qty = qty === undefined || qty === 1 || v >= 1 ? v : qty * v;
        continue;
      }
      if (w === 'poco' || w === 'poquito') { un = 'r'; qty = .5; continue; }
      if (w === 'par') { qty = 2; continue; }
      if (Object.hasOwn(MASS, w) && w.length > 2) { const m2 = T[i + 1]?.w === 'y' && /^medi[oa]$/.test(T[i + 2]?.w); mass = MASS[w] * (m2 ? 1.5 : 1); if (m2) i += 2; continue; }
      const un0 = unit(T[i]);
      if (un0 !== undefined) { flush(); un = un0; beer = BEER.has(w); if (qty === undefined) qty = 1; continue; }
      if (Object.hasOwn(SIZE, T[i].w) || Object.hasOwn(SIZE, w.replace(/s$/, ''))) { const z = SIZE[w] ?? SIZE[w.replace(/s$/, '')]; if (!sep && last() && !last().set && qty === undefined) last().q *= z; else size = z; continue; }
      if (SEP.has(w)) { flush(); end(); if (w !== 'y' && w !== 'con') reset(); sep = true; if (w !== 'y') neg = false; continue; }
      if (FRY.test(w) && last() && !sep) { items.push({f: FOODS.find(f => f.n === 'Aceite de oliva'), q: 10, set: true}); continue; }
      if (SKIP.has(w)) continue;
      if (neg) { neg = false; continue; }
      if (T[i].de && last() && !sep) continue;
      bad.push(w); reset();
    }
    flush(); end();
    return {items: items.map(({f, q}) => { q = Math.min(5000, Math.round(q)); return {n: f.n, q, k: f.k * q / 100, p: f.p * q / 100, h: f.h * q / 100, g: f.g * q / 100}; }).filter(x => x.q > 0), no};
  };
})();
