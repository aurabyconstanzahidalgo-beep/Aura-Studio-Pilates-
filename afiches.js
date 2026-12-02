/* Aura · generador de afiches de promociones (lo usan el panel y la app de alumnas) */
(function () {
  function segundoDomingo(a, mes) { var d = new Date(a, mes - 1, 1); var dom = 1 + (7 - d.getDay()) % 7; return dom + 7; }
  function ultimoViernes(a, mes) { var d = new Date(a, mes, 0); return d.getDate() - (d.getDay() + 2) % 7; }
  function f(a, m, d) { return a + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2); }

  var TEMAS = {
    rosa:    { velo: 'rgba(250,238,232,.62)', titulo: '#4A2F2C', texto: '#6B4E47', acento: '#B76E79', oro: '#A8735C', pastilla: 'rgba(255,250,247,.9)' },
    oscuro:  { velo: 'rgba(38,26,28,.80)',    titulo: '#F7E9E1', texto: '#E6D2C6', acento: '#E2BC9F', oro: '#E2BC9F', pastilla: 'rgba(255,255,255,.08)' },
    pasion:  { velo: 'rgba(160,82,96,.78)',   titulo: '#FFF6F3', texto: '#FBE3E3', acento: '#FFFFFF', oro: '#FFE1D6', pastilla: 'rgba(255,255,255,.14)' },
    patrias: { velo: 'rgba(250,240,236,.66)', titulo: '#3A2A2A', texto: '#5E4A47', acento: '#B23A3A', oro: '#2F4E8C', pastilla: 'rgba(255,250,247,.9)' },
    navidad: { velo: 'rgba(248,238,230,.66)', titulo: '#3D2C27', texto: '#5E4A42', acento: '#4E7A5A', oro: '#B0453E', pastilla: 'rgba(255,250,247,.9)' },
    verde:   { velo: 'rgba(246,242,234,.62)', titulo: '#3B3A2E', texto: '#5A584A', acento: '#6F8B68', oro: '#A8735C', pastilla: 'rgba(255,252,247,.9)' }
  };

  /* Fechas importantes del año (Chile). fechas(año) da el rango sugerido. */
  var PLANTILLAS = [
    { id: 'anio',      nombre: 'Año Nuevo',            ceja: 'AÑO NUEVO',          titulo: 'Empieza el año en movimiento',  texto: 'Tu mejor propósito: cuidarte. Parte el año con tu pack.',   tema: 'oscuro',  adorno: 'brillos', fechas: function (a) { return [f(a, 1, 1), f(a, 1, 15)]; } },
    { id: 'valentin',  nombre: 'San Valentín',         ceja: 'SAN VALENTÍN',       titulo: 'Ven con tu persona favorita',   texto: 'Trae a tu pareja o amiga y entrenen juntas.',              tema: 'pasion',  adorno: 'corazones', fechas: function (a) { return [f(a, 2, 7), f(a, 2, 15)]; } },
    { id: 'vuelta',    nombre: 'Vuelta a la rutina',   ceja: 'MARZO',              titulo: 'Vuelve a tu rutina',            texto: 'Retoma tus clases con un regalo de bienvenida.',          tema: 'verde',   adorno: 'hojas',   fechas: function (a) { return [f(a, 3, 1), f(a, 3, 15)]; } },
    { id: 'mujer',     nombre: 'Día de la Mujer',      ceja: '8 DE MARZO',         titulo: 'Día de la Mujer',               texto: 'Celebramos tu fuerza. Este día es para ti.',              tema: 'rosa',    adorno: 'brillos', fechas: function (a) { return [f(a, 3, 6), f(a, 3, 10)]; } },
    { id: 'madre',     nombre: 'Día de la Madre',      ceja: 'DÍA DE LA MADRE',    titulo: 'Regálale bienestar',            texto: 'El mejor regalo para mamá: tiempo para ella.',            tema: 'rosa',    adorno: 'hojas',   fechas: function (a) { var d = segundoDomingo(a, 5); return [f(a, 5, 1), f(a, 5, d)]; } },
    { id: 'invierno',  nombre: 'Promo de invierno',    ceja: 'INVIERNO',           titulo: 'Que el frío no te pare',        texto: 'Mantén tu cuerpo activo todo el invierno.',               tema: 'rosa',    adorno: 'brillos', fechas: function (a) { return [f(a, 6, 21), f(a, 7, 31)]; } },
    { id: 'patrias',   nombre: 'Fiestas Patrias',      ceja: 'FIESTAS PATRIAS',    titulo: 'Celebra moviéndote',            texto: 'Antes y después del 18, tu cuerpo te lo agradece.',       tema: 'patrias', adorno: 'cinta',   fechas: function (a) { return [f(a, 9, 10), f(a, 9, 21)]; } },
    { id: 'primavera', nombre: 'Primavera',            ceja: 'PRIMAVERA',          titulo: 'Florece con pilates',           texto: 'Nueva estación, nueva energía.',                          tema: 'verde',   adorno: 'hojas',   fechas: function (a) { return [f(a, 9, 22), f(a, 10, 10)]; } },
    { id: 'black',     nombre: 'Black Friday',         ceja: 'BLACK FRIDAY',       titulo: 'Black Friday',                  texto: 'Solo por estos días, el mejor precio del año.',           tema: 'oscuro',  adorno: 'brillos', fechas: function (a) { var d = ultimoViernes(a, 11); return [f(a, 11, d), f(a, 11, Math.min(30, d + 3))]; } },
    { id: 'cyber',     nombre: 'CyberDay',             ceja: 'CYBERDAY',           titulo: 'CyberDay Aura',                 texto: 'Compra tu pack desde la app con descuento.',              tema: 'oscuro',  adorno: 'brillos', fechas: function (a) { return [f(a, 6, 2), f(a, 6, 4)]; } },
    { id: 'navidad',   nombre: 'Navidad',              ceja: 'NAVIDAD',            titulo: 'Regala pilates',                texto: 'Una gift card de clases es el regalo perfecto.',          tema: 'navidad', adorno: 'brillos', fechas: function (a) { return [f(a, 12, 1), f(a, 12, 24)]; } },
    { id: 'aniversario', nombre: 'Aniversario Aura',   ceja: 'ANIVERSARIO',        titulo: 'Celebramos juntas',             texto: 'Gracias por ser parte de Aura.',                          tema: 'rosa',    adorno: 'brillos', fechas: function (a) { return ['', '']; } },
    { id: 'libre',     nombre: 'Personalizada',        ceja: 'PROMOCIÓN',          titulo: 'Oferta especial',               texto: 'Aprovecha esta oferta por tiempo limitado.',              tema: 'rosa',    adorno: 'hojas',   fechas: function (a) { return ['', '']; } }
  ];
  function plantilla(id) { return PLANTILLAS.filter(function (p) { return p.id === id; })[0] || PLANTILLAS[PLANTILLAS.length - 1]; }

  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function plata(n) { return '$' + String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function textoDescuento(d) { if (!(+d.descuento_valor > 0)) return ''; return d.descuento_tipo === '$' ? plata(d.descuento_valor) : Math.round(d.descuento_valor) + '%'; }

  var fondo = null;
  function cargarFondo() {
    if (fondo) return fondo;
    fondo = new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = 'fondo.jpg'; });
    return fondo;
  }
  function fuentes() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(['600 100px "Playfair Display"', 'italic 500 40px "Playfair Display"', '700 30px Montserrat', '500 30px Montserrat']
      .map(function (q) { return document.fonts.load(q).catch(function () {}); }));
  }
  function espaciado(x, t, cx, y, esp) {
    var w = 0, i; for (i = 0; i < t.length; i++) w += x.measureText(t[i]).width + (i < t.length - 1 ? esp : 0);
    var px = cx - w / 2; for (i = 0; i < t.length; i++) { x.fillText(t[i], px, y); px += x.measureText(t[i]).width + esp; }
  }
  function lineas(x, t, ancho) {
    var pal = String(t || '').split(/\s+/), out = [], l = '';
    pal.forEach(function (p) { var prueba = l ? l + ' ' + p : p; if (x.measureText(prueba).width > ancho && l) { out.push(l); l = p; } else l = prueba; });
    if (l) out.push(l); return out;
  }
  function chispa(x, cx, cy, r, color) {
    x.save(); x.fillStyle = color; x.beginPath();
    x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r);
    x.fill(); x.restore();
  }
  function corazon(x, cx, cy, s, color) {
    x.save(); x.fillStyle = color; x.beginPath(); x.moveTo(cx, cy + s * .35);
    x.bezierCurveTo(cx - s, cy - s * .35, cx - s * .45, cy - s, cx, cy - s * .45);
    x.bezierCurveTo(cx + s * .45, cy - s, cx + s, cy - s * .35, cx, cy + s * .35); x.fill(); x.restore();
  }
  function hoja(x, cx, cy, s, ang, color) {
    x.save(); x.translate(cx, cy); x.rotate(ang); x.strokeStyle = color; x.lineWidth = 3; x.beginPath();
    x.moveTo(0, 0); x.quadraticCurveTo(s * .5, -s * .35, s, 0); x.quadraticCurveTo(s * .5, s * .35, 0, 0); x.moveTo(0, 0); x.lineTo(s, 0); x.stroke(); x.restore();
  }
  function pastilla(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }

  /* Dibuja el afiche en un canvas (1080x1350, formato Instagram). d = datos de la promoción. */
  function dibujar(canvas, d) {
    return Promise.all([cargarFondo(), fuentes()]).then(function (r) {
      var img = r[0], pl = plantilla(d.plantilla), T = TEMAS[pl.tema], W = 1080, H = 1350, x = canvas.getContext('2d');
      canvas.width = W; canvas.height = H;
      var serif = '"Playfair Display", Georgia, serif', sans = 'Montserrat, Arial, sans-serif';
      x.fillStyle = '#F3E3DA'; x.fillRect(0, 0, W, H);
      if (img) { var esc = H / img.height, iw = img.width * esc; x.drawImage(img, -(iw - W) * 0.32, 0, iw, H); }
      x.fillStyle = T.velo; x.fillRect(0, 0, W, H);
      // adornos
      if (pl.adorno === 'brillos') { chispa(x, 150, 260, 34, T.oro); chispa(x, 930, 200, 22, T.oro); chispa(x, 900, 1080, 30, T.oro); chispa(x, 170, 1010, 18, T.oro); }
      if (pl.adorno === 'corazones') { [[140, 250, 34], [950, 230, 26], [920, 1060, 40], [170, 1030, 22], [860, 380, 16]].forEach(function (c) { corazon(x, c[0], c[1], c[2], 'rgba(255,255,255,.55)'); }); }
      if (pl.adorno === 'hojas') { hoja(x, 90, 260, 120, -0.6, T.oro); hoja(x, 110, 300, 90, -0.1, T.oro); hoja(x, 990, 1060, 120, 2.5, T.oro); hoja(x, 960, 1100, 90, 3.0, T.oro); }
      if (pl.adorno === 'cinta') { var cs = ['#2F4E8C', '#FFFFFF', '#B23A3A']; cs.forEach(function (c, i) { x.fillStyle = c; x.fillRect(0, 26 + i * 14, W, 14); x.fillRect(0, H - 68 + i * 14, W, 14); }); }
      x.textAlign = 'left'; x.textBaseline = 'alphabetic';
      // marca
      x.fillStyle = T.titulo; x.font = '500 60px ' + serif; espaciado(x, 'AURA', W / 2, 150, 26);
      x.fillStyle = T.texto; x.font = '600 20px ' + sans; espaciado(x, 'STUDIO PILATES', W / 2, 188, 9);
      x.strokeStyle = T.oro; x.lineWidth = 2; x.beginPath(); x.moveTo(W / 2 - 60, 226); x.lineTo(W / 2 + 60, 226); x.stroke();
      // Contenido: primero se mide, después se centra entre la marca y el pie
      var ops = [], alto = 0;
      function paso(h, fn) { ops.push({ h: h, fn: fn }); alto += h; }
      var ceja = (d.ceja || pl.ceja).toUpperCase();
      paso(40, function (y) { x.textAlign = 'left'; x.fillStyle = T.acento; x.font = '700 30px ' + sans; espaciado(x, ceja, W / 2, y + 30, 7); x.textAlign = 'center'; });
      var tam = 104; x.font = '600 ' + tam + 'px ' + serif; var ls = lineas(x, d.titulo || pl.titulo, 900);
      if (ls.length > 2) { tam = 84; x.font = '600 ' + tam + 'px ' + serif; ls = lineas(x, d.titulo || pl.titulo, 920).slice(0, 3); }
      paso(ls.length * tam * 1.08 + 24, function (y) { x.fillStyle = T.titulo; x.font = '600 ' + tam + 'px ' + serif; ls.forEach(function (l, i) { x.fillText(l, W / 2, y + tam * (i + 0.9) * 1.08); }); });
      var dsc = textoDescuento(d);
      if (dsc) paso(250, function (y) {
        x.fillStyle = T.acento; x.font = '600 200px ' + serif; x.fillText(dsc, W / 2, y + 180);
        x.textAlign = 'left'; x.font = '700 30px ' + sans; espaciado(x, 'DE DESCUENTO', W / 2, y + 230, 8); x.textAlign = 'center';
      });
      x.font = 'italic 500 42px ' + serif; var lt = lineas(x, d.texto || pl.texto, 860).slice(0, 3);
      paso(lt.length * 58 + 20, function (y) { x.fillStyle = T.texto; x.font = 'italic 500 42px ' + serif; lt.forEach(function (l, i) { x.fillText(l, W / 2, y + 46 + i * 58); }); });
      if (d.codigo) paso(190, function (y) {
        y += 30; x.font = '700 58px ' + sans; var cw = Math.max(420, x.measureText(d.codigo).width + 140), ch = 150;
        pastilla(x, W / 2 - cw / 2, y, cw, ch, 28); x.fillStyle = T.pastilla; x.fill();
        x.setLineDash([12, 10]); x.lineWidth = 3; x.strokeStyle = T.acento; x.stroke(); x.setLineDash([]);
        x.fillStyle = T.texto; x.font = '700 22px ' + sans; x.textAlign = 'left'; espaciado(x, 'USA EL CÓDIGO', W / 2, y + 46, 6); x.textAlign = 'center';
        x.fillStyle = T.titulo; x.font = '700 58px ' + sans; x.fillText(d.codigo, W / 2, y + 114);
      });
      x.textAlign = 'center';
      var y = 250 + Math.max(10, (H - 200 - 250 - alto) / 2);
      ops.forEach(function (o) { o.fn(y); y += o.h; });
      // vigencia y pie
      x.fillStyle = T.texto; x.font = '500 28px ' + sans;
      if (d.hasta) { var p = d.hasta.split('-'); x.fillText('Válido hasta el ' + (+p[2]) + ' de ' + MESES[+p[1] - 1], W / 2, H - 150); }
      x.fillStyle = T.titulo; x.font = '700 28px ' + sans; x.fillText('@' + String(d.instagram || 'aura_bycontanzahidalgo').replace(/^@/, '') + '  ·  Reserva en la app', W / 2, H - 100);
      return canvas;
    });
  }
  /* Devuelve el afiche como imagen (data URL) */
  var cache = {};
  function imagen(d) {
    var k = JSON.stringify([d.plantilla, d.titulo, d.texto, d.codigo, d.descuento_tipo, d.descuento_valor, d.hasta, d.ceja]);
    if (!cache[k]) cache[k] = dibujar(document.createElement('canvas'), d).then(function (c) { return c.toDataURL('image/jpeg', 0.9); });
    return cache[k];
  }
  window.AuraAfiches = { PLANTILLAS: PLANTILLAS, plantilla: plantilla, dibujar: dibujar, imagen: imagen, textoDescuento: textoDescuento };
})();
