/*
 * Clockwork vs Chaos — flat SVG rendering of plates and pieces.
 * Original vector art: no textures from the game, no bitmaps, no scans.
 *
 * Piece labels and footprints follow the original S.C.R.A.P. asset set.
 */
(function (global) {
  'use strict';

  var SW = global.PlateFoundry;
  var GRID = SW.GRID;
  var CELL = 120 / GRID;        // 20 units per cell
  var uid = 0;

  var INK = '#101820';
  var PALE = '#eef2f6';
  var STEEL = '#b9c6d2';
  var DARK = '#1c2733';

  /* Front is meadow grass, back is dusty red rock — the two faces of the plate. */
  var FACE = {
    front: {
      top: '#83a85d',
      bottom: '#6a8c47',
      edge: 'rgba(24, 46, 20, .55)',
      tuft: '#4e7033',
      tuftLight: '#a9c67c',
      soil: '#8f6b3f',
      stone: '#8c9591'
    },
    back: {
      top: '#d99b87',
      bottom: '#c67f6d',
      edge: 'rgba(255, 236, 224, .55)',
      tuft: '#a8624f',
      tuftLight: '#e8b6a2',
      soil: '#8d4a3c',
      stone: '#7c5a50'
    }
  };

  /* ------------------------------------------------------- piece glyphs -- */

  /* Player Mech — seen from above */
  function glyphPlayer() {
    return '<rect x="-7.6" y="-3.9" width="3" height="5" rx="1.3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="4.6" y="-3.9" width="3" height="5" rx="1.3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="-3.9" y="2" width="3.3" height="4.6" rx="1.2" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="0.6" y="2" width="3.3" height="4.6" rx="1.2" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="-4.7" y="-4.8" width="9.4" height="7.6" rx="2.3" fill="' + PALE + '" stroke="' + INK + '" stroke-width="1.25"/>' +
      '<rect x="-2.3" y="-3" width="4.6" height="2.4" rx="1.2" fill="' + INK + '"/>' +
      '<circle cx="0" cy="1.5" r="1.25" fill="#ffb020" stroke="' + INK + '" stroke-width="0.6"/>';
  }

  /* Boss Mech — heavier frame, red visor, horns */
  function glyphBoss() {
    return '<path d="M-5.8 -5.2L-8 -8.4L-3.2 -6.6Z" fill="#cf2b2b" stroke="' + INK + '" stroke-width="1"/>' +
      '<path d="M5.8 -5.2L8 -8.4L3.2 -6.6Z" fill="#cf2b2b" stroke="' + INK + '" stroke-width="1"/>' +
      '<rect x="-4.6" y="2.4" width="3.8" height="4.8" rx="1.3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="0.8" y="2.4" width="3.8" height="4.8" rx="1.3" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="-6.4" y="-3.4" width="3.2" height="5.4" rx="1.4" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="3.2" y="-3.4" width="3.2" height="5.4" rx="1.4" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<rect x="-5.6" y="-5.6" width="11.2" height="8.4" rx="2.4" fill="#cfd9e2" stroke="' + INK + '" stroke-width="1.35"/>' +
      '<rect x="-3.2" y="-3.6" width="6.4" height="2.7" rx="1.3" fill="#cf2b2b" stroke="' + INK + '" stroke-width="0.7"/>' +
      '<circle cx="0" cy="1.6" r="1.5" fill="#ffb020" stroke="' + INK + '" stroke-width="0.6"/>';
  }

  /* Minion — small horned unit */
  function glyphMinion() {
    return '<path d="M-4 -3.8L-6.6 -6.6L-2.2 -5.2Z" fill="' + INK + '"/>' +
      '<path d="M4 -3.8L6.6 -6.6L2.2 -5.2Z" fill="' + INK + '"/>' +
      '<path d="M0 -5.2C3.4 -5.2 5.1 -2.6 5.1 0.6C5.1 3.5 3 5.5 0 5.5C-3 5.5 -5.1 3.5 -5.1 0.6C-5.1 -2.6 -3.4 -5.2 0 -5.2Z"' +
      ' fill="' + PALE + '" stroke="' + INK + '" stroke-width="1.3"/>' +
      '<circle cx="-1.9" cy="-0.5" r="1.15" fill="#cf2b2b" stroke="' + INK + '" stroke-width="0.45"/>' +
      '<circle cx="1.9" cy="-0.5" r="1.15" fill="#cf2b2b" stroke="' + INK + '" stroke-width="0.45"/>' +
      '<path d="M-1.8 2.6H1.8" stroke="' + INK + '" stroke-width="1.2" stroke-linecap="round"/>';
  }

  /* Gear Ring */
  function glyphGear() {
    var teeth = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4 + Math.PI / 8;
      teeth += '<path d="M' + (Math.cos(a) * 4.1).toFixed(2) + ' ' + (Math.sin(a) * 4.1).toFixed(2) +
        'L' + (Math.cos(a) * 6.1).toFixed(2) + ' ' + (Math.sin(a) * 6.1).toFixed(2) +
        '" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="butt"/>';
    }
    return teeth +
      '<circle r="4.4" fill="none" stroke="' + INK + '" stroke-width="4.6"/>' +
      '<circle r="4.4" fill="none" stroke="#cdd7e0" stroke-width="2.6"/>' +
      '<circle r="4.4" fill="none" stroke="' + INK + '" stroke-width="0.7" stroke-opacity="0.5"/>';
  }

  /* The Bomb */
  function glyphBomb() {
    var spikes = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      spikes += '<path d="M' + (Math.cos(a) * 3.9).toFixed(2) + ' ' + (Math.sin(a) * 3.9).toFixed(2) +
        'L' + (Math.cos(a) * 6).toFixed(2) + ' ' + (Math.sin(a) * 6).toFixed(2) +
        '" stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round"/>';
    }
    return spikes +
      '<circle r="4.1" fill="' + DARK + '" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<circle cx="-1.3" cy="-1.3" r="1.1" fill="#7c8f9e"/>' +
      '<circle cx="1.2" cy="1.2" r="0.9" fill="#ffb020"/>';
  }

  /* Crystal Shard */
  function glyphShard() {
    return '<path d="M0 -6.4L4.5 -2.8L3.3 5.1L-3.3 5.1L-4.5 -2.8Z" fill="#8a4fc0"' +
      ' stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M0 -6.4L0 5.1L-3.3 5.1L-4.5 -2.8Z" fill="#6b34a0"/>' +
      '<path d="M0 -6.4L3.3 -1.2L0 2.2Z" fill="#c9a6ee" fill-opacity="0.9"/>' +
      '<path d="M-1.9 1.2L0 5.1" stroke="#b98ae4" stroke-width="0.9" fill="none"/>';
  }

  /* Goal Zone — hazard tape */
  function glyphTape() {
    return '<rect x="-6.6" y="-2.4" width="13.2" height="4.8" rx="0.9" fill="#f2c230"' +
      ' stroke="' + INK + '" stroke-width="1.2"/>' +
      '<path d="M-4.8 -2.2L-2.6 2.2M-1.8 -2.2L0.4 2.2M1 -2.2L3.2 2.2M3.8 -2.2L6 2.2"' +
      ' stroke="' + INK + '" stroke-width="1.2"/>';
  }

  /* ------------------------------------------------------------- ground -- */

  /* Deterministic pseudo random: a plate looks the same on every render. */
  function seeded(seed) {
    var s = (seed | 0) || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hash(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function blob(cx, cy, radius, rnd, fill, opacity) {
    var pts = [];
    var steps = 9;
    for (var i = 0; i < steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var rr = radius * (0.7 + rnd() * 0.45);
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + fill +
      '" fill-opacity="' + opacity + '"/>';
  }

  function pebble(cx, cy, size, fill) {
    return '<path d="M' + (cx - size) + ' ' + (cy + size * 0.55) +
      'L' + (cx - size * 0.15) + ' ' + (cy - size) +
      'L' + (cx + size) + ' ' + (cy + size * 0.45) +
      'Z" fill="' + fill + '" fill-opacity="0.55"/>' +
      '<path d="M' + (cx - size * 0.15) + ' ' + (cy - size) +
      'L' + (cx + size) + ' ' + (cy + size * 0.45) +
      '" stroke="#ffffff" stroke-opacity="0.28" stroke-width="0.8"/>';
  }

  /* A worn path crossing the plate. Being directional, it also makes rotation
     of the artwork readable at a glance. */
  function dirtPath(rnd) {
    var y0 = 6 + rnd() * 108;
    var y1 = 6 + rnd() * 108;
    var c1 = 18 + rnd() * 26;
    var c2 = 76 + rnd() * 26;
    var d = 'M-6 ' + y0.toFixed(1) +
      'C' + c1.toFixed(1) + ' ' + (y0 + (rnd() - 0.5) * 46).toFixed(1) +
      ' ' + c2.toFixed(1) + ' ' + (y1 + (rnd() - 0.5) * 46).toFixed(1) +
      ' 126 ' + y1.toFixed(1);
    var w = 8 + rnd() * 6;

    return '<path d="' + d + '" fill="none" stroke="#8a6738" stroke-opacity="0.20"' +
        ' stroke-width="' + w.toFixed(1) + '" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#b18e60" stroke-opacity="0.18"' +
        ' stroke-width="' + (w * 0.45).toFixed(1) + '" stroke-linecap="round"/>';
  }

  /* Terrain of one face, painted under the fields. */
  function groundTexture(face, seed) {
    var pal = FACE[face];
    var rnd = seeded(seed);
    var out = [];
    var i;

    if (face === 'front') {
      for (i = 0; i < 2; i++) out.push(dirtPath(rnd));

      for (i = 0; i < 3; i++) {
        out.push(blob(8 + rnd() * 104, 8 + rnd() * 104, 7 + rnd() * 9, rnd, pal.soil, 0.12));
      }

      for (i = 0; i < 30; i++) {
        var x = rnd() * 120;
        var y = 4 + rnd() * 112;
        var len = 2.4 + rnd() * 2.2;
        var lean = (rnd() - 0.5) * 1.4;
        out.push('<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) +
          'l' + lean.toFixed(1) + ' ' + (-len).toFixed(1) +
          'M' + x.toFixed(1) + ' ' + y.toFixed(1) +
          'l' + (lean + 1.6).toFixed(1) + ' ' + (-len * 0.65).toFixed(1) + '"' +
          ' fill="none" stroke="' + (i % 3 ? pal.tuft : pal.tuftLight) +
          '" stroke-width="0.85" stroke-linecap="round" stroke-opacity="0.5"/>');
      }

      for (i = 0; i < 3; i++) {
        out.push(pebble(10 + rnd() * 100, 10 + rnd() * 100, 1.6 + rnd() * 1.5, pal.stone));
      }
    } else {
      for (i = 0; i < 3; i++) {
        out.push(blob(8 + rnd() * 104, 8 + rnd() * 104, 9 + rnd() * 10, rnd, pal.soil, 0.12));
      }

      for (i = 0; i < 6; i++) {
        var cx = rnd() * 120;
        var cy = rnd() * 120;
        out.push('<path d="M' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
          'l' + (4 + rnd() * 8).toFixed(1) + ' ' + (rnd() * 6 - 3).toFixed(1) +
          'l' + (4 + rnd() * 6).toFixed(1) + ' ' + (rnd() * 8 - 4).toFixed(1) + '"' +
          ' fill="none" stroke="' + pal.soil +
          '" stroke-width="0.9" stroke-opacity="0.28" stroke-linecap="round"/>');
      }

      /* Fissures with a warm glow, so the back reads as cracked rock. */
      for (i = 0; i < 3; i++) {
        var fx = 6 + rnd() * 108;
        var fy = 6 + rnd() * 108;
        var fd = 'M' + fx.toFixed(1) + ' ' + fy.toFixed(1);
        for (var fs = 0; fs < 4; fs++) {
          fx += (rnd() - 0.5) * 22;
          fy += (rnd() - 0.5) * 22;
          fd += 'L' + fx.toFixed(1) + ' ' + fy.toFixed(1);
        }
        out.push('<path d="' + fd + '" fill="none" stroke="#5a2312" stroke-width="2.2"' +
          ' stroke-opacity="0.35" stroke-linecap="round" stroke-linejoin="round"/>');
        out.push('<path d="' + fd + '" fill="none" stroke="#ff6a12" stroke-width="1.1"' +
          ' stroke-opacity="0.34" stroke-linecap="round" stroke-linejoin="round"/>');
        out.push('<path d="' + fd + '" fill="none" stroke="#ffc04a" stroke-width="0.45"' +
          ' stroke-opacity="0.4" stroke-linecap="round" stroke-linejoin="round"/>');
      }

      for (i = 0; i < 3; i++) {
        out.push(pebble(10 + rnd() * 100, 10 + rnd() * 100, 1.4 + rnd() * 1.2, pal.stone));
      }
    }

    return out.join('');
  }

  /* Wall panels follow the occupancy mask of the original asset matrix:
     only the cells set to 1 are solid, the rest is a notch. */
  function renderPanel(type, cellX, cellY) {
    var def = SW.PIECES[type];
    var mask = def && def.mask;
    if (!mask) return '';

    var rows = mask.length;
    var cols = mask[0].length;
    var ox = cellX * CELL;
    var oy = cellY * CELL;
    var fills = [];
    var edges = [];
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        if (!mask[r][c]) continue;
        var X = ox + c * CELL;
        var Y = oy + r * CELL;
        fills.push('<rect x="' + X + '" y="' + Y + '" width="' + CELL + '" height="' + CELL + '"/>');
        if (X < minX) minX = X;
        if (Y < minY) minY = Y;
        if (X + CELL > maxX) maxX = X + CELL;
        if (Y + CELL > maxY) maxY = Y + CELL;

        if (r === 0 || !mask[r - 1][c]) edges.push('M' + X + ' ' + Y + 'h' + CELL);
        if (r === rows - 1 || !mask[r + 1][c]) edges.push('M' + X + ' ' + (Y + CELL) + 'h' + CELL);
        if (c === 0 || !mask[r][c - 1]) edges.push('M' + X + ' ' + Y + 'v' + CELL);
        if (c === cols - 1 || !mask[r][c + 1]) edges.push('M' + (X + CELL) + ' ' + Y + 'v' + CELL);
      }
    }

    var bw = maxX - minX;
    var bh = maxY - minY;
    var deco = '';

    if (type === 'school') {
      deco += '<rect x="' + minX + '" y="' + minY + '" width="' + bw + '" height="' + bh +
        '" fill="#cdd6de"/>';
      for (var by = minY + 7; by < maxY - 6; by += 15) {
        deco += '<rect x="' + (minX - 1) + '" y="' + by + '" width="' + (bw + 2) +
          '" height="7.5" fill="#f2c230"/>';
        for (var bx = minX + 2; bx < maxX - 2; bx += 9) {
          deco += '<path d="M' + bx + ' ' + (by + 7.5) + 'L' + (bx + 5) + ' ' + by +
            '" stroke="' + INK + '" stroke-width="1"/>';
        }
      }
    } else {
      deco += '<rect x="' + minX + '" y="' + minY + '" width="' + bw + '" height="' + bh +
        '" fill="#3a1a12"/>';
      deco += '<path d="M' + (minX + bw * 0.3) + ' ' + (minY + 6) +
        'L' + (minX + bw * 0.62) + ' ' + (minY + bh * 0.24) +
        'L' + (minX + bw * 0.4) + ' ' + (minY + bh * 0.48) +
        'L' + (minX + bw * 0.68) + ' ' + (minY + bh * 0.66) +
        'L' + (minX + bw * 0.46) + ' ' + (minY + bh * 0.88) +
        'L' + (minX + bw * 0.56) + ' ' + (minY + bh - 6) + '"' +
        ' fill="none" stroke="#ff7a2e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      deco += '<path d="M' + (minX + bw * 0.8) + ' ' + (minY + 9) +
        'L' + (minX + bw * 0.62) + ' ' + (minY + bh * 0.4) + '"' +
        ' fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round"/>';
    }

    var id = 'pn' + (++uid);
    return '<clipPath id="' + id + '">' + fills.join('') + '</clipPath>' +
      '<g clip-path="url(#' + id + ')">' + deco + '</g>' +
      '<path d="' + edges.join('') + '" fill="none" stroke="' + INK + '"' +
      ' stroke-width="1.7" stroke-linejoin="round"/>';
  }

  function glyph(type) {
    if (type === 'minion-3') return glyphPlayer();
    if (type === 'minion-1') return glyphBoss();
    if (type === 'minion-2') return glyphMinion();
    if (type === 'gear') return glyphGear();
    if (type === 'bomb') return glyphBomb();
    if (type === 'shard') return glyphShard();
    if (type === 'tape') return glyphTape();
    return '<rect x="-4.4" y="-4.4" width="8.8" height="8.8" transform="rotate(45)"' +
      ' fill="' + PALE + '" stroke="' + INK + '" stroke-width="1.4"/>';
  }

  /* 20 x 20 palette icon, independent of the board footprint */
  function renderIcon(type) {
    if (type === 'school' || type === 'lava') {
      var inner = type === 'school'
        ? '<rect x="4.5" y="1.5" width="11" height="17" rx="2" fill="#cdd6de" stroke="' + INK + '" stroke-width="1.3"/>' +
          '<rect x="6" y="5" width="8" height="3.4" fill="#f2c230" stroke="' + INK + '" stroke-width="0.6"/>' +
          '<rect x="6" y="11" width="8" height="3.4" fill="#f2c230" stroke="' + INK + '" stroke-width="0.6"/>'
        : '<rect x="4.5" y="1.5" width="11" height="17" rx="2" fill="#3a1a12" stroke="' + INK + '" stroke-width="1.3"/>' +
          '<path d="M7 4L11 8L8 12L12 16" fill="none" stroke="#ff7a2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
      return inner;
    }
    return '<g transform="translate(10 10) scale(0.95)">' + glyph(type) + '</g>';
  }

  /* Board piece, centred in its footprint */
  /* `rot` turns the piece in place. The art is laid out for the unrotated box
     and turned about the centre of the footprint it occupies after the turn,
     so a 3 × 6 panel becomes a 6 × 3 one that fills its box. */
  function renderPiece(type, cellX, cellY, w, h, rot, fw, fh) {
    w = w || 1;
    h = h || 1;
    rot = ((rot | 0) % 4 + 4) % 4;
    fw = fw || w;
    fh = fh || h;

    var cx = (cellX + fw / 2) * CELL;
    var cy = (cellY + fh / 2) * CELL;

    if (type === 'school' || type === 'lava') {
      var sx = cellX + fw / 2 - w / 2;
      var sy = cellY + fh / 2 - h / 2;
      return '<g class="piece">' +
        '<g transform="rotate(' + rot * 90 + ' ' + cx + ' ' + cy + ')">' +
          renderPanel(type, sx, sy) +
        '</g></g>';
    }

    var s = Math.min(w, h);

    return '<g class="piece" transform="translate(' + cx + ' ' + cy + ')' +
      (rot ? ' rotate(' + rot * 90 + ')' : '') +
      ' scale(' + s + ')">' + glyph(type) + '</g>';
  }

  /* --------------------------------------------------------------- cells -- */

  function cellRect(x, y, fill) {
    return '<rect x="' + (x * CELL + 1) + '" y="' + (y * CELL + 1) + '" width="' + (CELL - 2) +
      '" height="' + (CELL - 2) + '" rx="1.6" fill="' + fill + '"/>';
  }

  /* Carved rune: spear-headed, so the point always shows the direction. */
  /* A Nordic rune, drawn as one continuous stroke so it can be carved in the
     colour of the field. Rotating it turns the mark to its direction. */
  var RUNE = 'M0 -6.4V6.4M0 -6.4L4.3 -3.4L0 -0.4M0 -0.4L4.6 6.1';

  /* Round rune stone: a disc of rock with the rune carved into it. */
  function drawRune(x, y, cx, cy, colour, dir) {
    var r = 8.4;
    var turn = 'translate(' + cx + ' ' + cy + ') rotate(' + dir * 90 + ')';

    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 0.8) + '" fill="#6f6759"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#c6bfaf"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 0.9) + '" fill="#ded8cb"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 0.9) + '" fill="' + colour +
        '" fill-opacity="0.22"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 0.9) + '" fill="none"' +
        ' stroke="#8b8272" stroke-width="0.7" stroke-opacity="0.55"/>' +
      '<g transform="' + turn + '">' +
        '<path d="' + RUNE + '" fill="none" stroke="#26251f" stroke-width="3.4"' +
          ' stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + RUNE + '" fill="none" stroke="' + colour + '" stroke-width="2.1"' +
          ' stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>';
  }

  /* Stone basin with glowing water — the well. */
  function drawWell(x, y) {
    var cx = (x + 0.5) * CELL;
    var cy = (y + 0.5) * CELL;

    function rim(a) {
      return 'cx="' + cx + '" cy="' + cy + '" r="' + a + '"';
    }

    return '<circle ' + rim(9.8) + ' fill="#8ceaff" fill-opacity="0.12"/>' +
      '<circle ' + rim(9.1) + ' fill="#6f6759"/>' +
      '<circle ' + rim(8.2) + ' fill="#b3ab9c"/>' +
      '<circle ' + rim(7.3) + ' fill="none" stroke="#6f6759" stroke-width="0.7" stroke-opacity="0.55"/>' +
      '<path d="M' + (cx - 7.6) + ' ' + cy + 'h15.2 M' + cx + ' ' + (cy - 7.6) + 'v15.2"' +
      ' stroke="#6f6759" stroke-width="0.7" stroke-opacity="0.35"/>' +
      '<circle ' + rim(6.2) + ' fill="#0b5a76"/>' +
      '<circle ' + rim(5.3) + ' fill="#2fb6d8"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy - 0.7) + '" rx="3.5" ry="2.2"' +
      ' fill="#bfefff" fill-opacity="0.85"/>' +
      '<circle cx="' + (cx - 2.4) + '" cy="' + (cy + 1.6) + '" r="0.8" fill="#9ce9ff" fill-opacity="0.7"/>' +
      '<circle cx="' + (cx + 2.6) + '" cy="' + (cy + 1.1) + '" r="0.6" fill="#9ce9ff" fill-opacity="0.6"/>';
  }

  /* -------------------------------------------------------- energy lines -- */

  /* The backs of the plates carry glowing lines that feed the rune stones.
     Colours match the four field colours; the metal pucks sit on the grid. */
  var LASER = {
    red: { glow: '#ff2d12', hot: '#ff5a36', core: '#ffe3d8' },
    orange: { glow: '#ff7a00', hot: '#ffa726', core: '#fff1c8' },
    green: { glow: '#2ad13a', hot: '#63e04b', core: '#e6ffd9' },
    blue: { glow: '#6d5bff', hot: '#9b8bff', core: '#efebff' }
  };

  function laserPuck(x, y, pal) {
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.7"' +
        ' fill="#3d4650" stroke="#1d242b" stroke-width="0.6"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.8" fill="#8b96a1"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.15" fill="' + pal.hot + '"/>' +
      '<circle cx="' + (x - 0.5).toFixed(1) + '" cy="' + (y - 0.6).toFixed(1) + '" r="0.5"' +
        ' fill="#ffffff" fill-opacity="0.85"/>';
  }

  function laserPath(beam, seed) {
    var rnd = seeded(seed);
    var ax = beam.from[0] * CELL;
    var ay = beam.from[1] * CELL;
    var bx = beam.to[0] * CELL;
    var by = beam.to[1] * CELL;
    var dx = bx - ax;
    var dy = by - ay;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    /* Unit normal, so the line can wander sideways without leaving the axis. */
    var nx = -dy / len;
    var ny = dx / len;
    var steps = Math.max(5, Math.round(len / 3.6));
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var off = (i === 0 || i === steps) ? 0 : (rnd() - 0.5) * 2.4;
      pts.push([ax + dx * t + nx * off, ay + dy * t + ny * off]);
    }
    return pts;
  }

  function drawLaser(beam, seed) {
    var pal = LASER[beam.colour] || LASER.orange;
    var pts = laserPath(beam, seed);
    var d = 'M' + pts.map(function (p) {
      return p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    }).join('L');

    var out = [];
    out.push('<path d="' + d + '" fill="none" stroke="' + pal.glow + '" stroke-width="4.6"' +
      ' stroke-opacity="0.16" stroke-linecap="round" stroke-linejoin="round"/>');
    out.push('<path d="' + d + '" fill="none" stroke="' + pal.glow + '" stroke-width="2.6"' +
      ' stroke-opacity="0.32" stroke-linecap="round" stroke-linejoin="round"/>');
    out.push('<path d="' + d + '" fill="none" stroke="' + pal.hot + '" stroke-width="1.35"' +
      ' stroke-opacity="0.92" stroke-linecap="round" stroke-linejoin="round"/>');
    out.push('<path d="' + d + '" fill="none" stroke="' + pal.core + '" stroke-width="0.45"' +
      ' stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round"/>');

    /* Small sparks jumping off the line. */
    var rnd = seeded(seed + 77);
    for (var i = 1; i < pts.length - 1; i++) {
      if (rnd() > 0.45) continue;
      var p = pts[i];
      var a = (rnd() - 0.5) * 2.6;
      out.push('<path d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) +
        'l' + (Math.cos(a) * 2.2).toFixed(1) + ' ' + (Math.sin(a) * 2.2).toFixed(1) + '"' +
        ' stroke="' + pal.core + '" stroke-width="0.4" stroke-opacity="0.75"' +
        ' stroke-linecap="round"/>');
    }

    out.push(laserPuck(beam.from[0] * CELL, beam.from[1] * CELL, pal));
    out.push(laserPuck(beam.to[0] * CELL, beam.to[1] * CELL, pal));

    return '<g class="laser">' + out.join('') + '</g>';
  }

  /* Irregular outline around a point; used for shadow blobs and molten pools
     so nothing reads as a plain rectangle. */
  function jagged(cx, cy, radius, rnd, points, squash) {
    points = points || 9;
    squash = squash || 1;
    var pts = [];
    for (var i = 0; i < points; i++) {
      var ang = -Math.PI / 2 + i * Math.PI * 2 / points + (rnd() - 0.5) * 0.3;
      var r = radius * (0.82 + rnd() * 0.34);
      pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * squash]);
    }
    return 'M' + pts.map(function (pt) {
      return pt[0].toFixed(1) + ' ' + pt[1].toFixed(1);
    }).join('L') + 'Z';
  }

  /* Connected lava cells form one pool: single bright core per pool, cooling
     crust chips at the rims. Cells are 4-connected, so diagonal touches stay
     separate, which keeps the outlines irregular. */
  function lavaClusters(grid) {
    var seen = [];
    var clusters = [];
    for (var y = 0; y < GRID; y++) {
      seen.push([]);
      for (var x = 0; x < GRID; x++) seen[y].push(false);
    }

    for (y = 0; y < GRID; y++) {
      for (x = 0; x < GRID; x++) {
        if (grid[y][x] !== 'lava' || seen[y][x]) continue;
        var cells = [];
        var stack = [[x, y]];
        seen[y][x] = true;
        while (stack.length) {
          var c = stack.pop();
          cells.push(c);
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
            var nx2 = c[0] + d[0];
            var ny2 = c[1] + d[1];
            if (nx2 < 0 || ny2 < 0 || nx2 >= GRID || ny2 >= GRID) return;
            if (seen[ny2][nx2] || grid[ny2][nx2] !== 'lava') return;
            seen[ny2][nx2] = true;
            stack.push([nx2, ny2]);
          });
        }
        clusters.push(cells);
      }
    }
    return clusters;
  }

  function drawLavaPools(grid, face) {
    var rnd = seeded(hash(JSON.stringify(grid.map(function (row) {
      return row.map(function (c) { return c === 'lava' ? 'l' : '.'; }).join('');
    }).join(''))));
    var out = [];
    var clusters = lavaClusters(grid);
    var crust = face === 'back' ? '#5b1907' : '#6d1f04';
    var lava = [];
    clusters.forEach(function (cells) { lava = lava.concat(cells); });

    /* Burnt rim under the whole pool area, then two passes of molten blobs so
       overlapping cells merge without one covering another's highlight. */
    lava.forEach(function (c) {
      out.push('<rect x="' + (c[0] * CELL) + '" y="' + (c[1] * CELL) + '" width="' + CELL +
        '" height="' + CELL + '" fill="' + crust + '"/>');
    });
    lava.forEach(function (c) {
      out.push('<path d="' + jagged((c[0] + 0.5) * CELL, (c[1] + 0.5) * CELL, CELL * 0.63,
        seeded(c[0] * 53 + c[1] * 19 + 11), 9) + '" fill="#d8420a"/>');
    });
    lava.forEach(function (c) {
      out.push('<path d="' + jagged((c[0] + 0.5) * CELL, (c[1] + 0.5) * CELL, CELL * 0.55,
        seeded(c[0] * 71 + c[1] * 23 + 5), 9) + '" fill="#f2590c"/>');
    });

    /* Solid body under the blobs, so a multi-cell pool has no star-shaped gap
       in the middle. */
    clusters.forEach(function (cells) {
      var x0 = GRID;
      var y0 = GRID;
      var x1 = 0;
      var y1 = 0;
      cells.forEach(function (c) {
        x0 = Math.min(x0, c[0]);
        y0 = Math.min(y0, c[1]);
        x1 = Math.max(x1, c[0]);
        y1 = Math.max(y1, c[1]);
      });
      var bx = x0 * CELL;
      var by = y0 * CELL;
      var bw = (x1 - x0 + 1) * CELL;
      var bh = (y1 - y0 + 1) * CELL;
      out.push('<rect x="' + (bx + 0.6) + '" y="' + (by + 0.6) + '" width="' + (bw - 1.2) +
        '" height="' + (bh - 1.2) + '" rx="' + (CELL * 0.4) + '" fill="#d8420a"/>');
      out.push('<rect x="' + (bx + 2.2) + '" y="' + (by + 2.2) + '" width="' + (bw - 4.4) +
        '" height="' + (bh - 4.4) + '" rx="' + (CELL * 0.34) + '" fill="#f2590c"/>');
    });

    clusters.forEach(function (cells, ci) {
      var sumX = 0;
      var sumY = 0;
      cells.forEach(function (c) {
        sumX += (c[0] + 0.5) * CELL;
        sumY += (c[1] + 0.5) * CELL;
      });
      var mx = sumX / cells.length;
      var my = sumY / cells.length;
      var spread = Math.min(6.2, 2.6 + cells.length * 1.05);

      out.push('<ellipse cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) +
        '" rx="' + (spread + 3).toFixed(1) + '" ry="' + (spread + 2.4).toFixed(1) +
        '" fill="#ff9a1e" fill-opacity="0.7"/>');
      out.push('<ellipse cx="' + (mx - 0.6).toFixed(1) + '" cy="' + (my - 0.5).toFixed(1) +
        '" rx="' + spread.toFixed(1) + '" ry="' + (spread * 0.86).toFixed(1) +
        '" fill="#ffc03a"/>');
      out.push('<ellipse cx="' + (mx - 1.1).toFixed(1) + '" cy="' + (my - 0.9).toFixed(1) +
        '" rx="' + (spread * 0.5).toFixed(1) + '" ry="' + (spread * 0.38).toFixed(1) +
        '" fill="#fff0b0"/>');

      /* Cooling crust chips sit on the rim of the pool, not in its core. */
      cells.forEach(function (c, ci2) {
        var r = seeded(ci * 31 + ci2 * 7 + 3);
        var edge = c[0] === 0 || c[1] === 0 || c[0] === GRID - 1 || c[1] === GRID - 1;
        var n = edge ? 3 : 2;
        for (var k = 0; k < n; k++) {
          var px = (c[0] + 0.15 + r() * 0.7) * CELL;
          var py = (c[1] + 0.15 + r() * 0.7) * CELL;
          var dx = px - mx;
          var dy = py - my;
          if (Math.sqrt(dx * dx + dy * dy) < spread * 0.55) continue;
          out.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) +
            '" r="' + (0.45 + r() * 0.6).toFixed(2) + '" fill="#5b1907" fill-opacity="0.8"/>');
        }
      });
    });

    return out.join('');
  }

  function drawCell(cell, x, y, face) {
    if (!cell) return '';
    var cx = (x + 0.5) * CELL;
    var cy = (y + 0.5) * CELL;

    if (cell === 'crystal') return drawWell(x, y);

    /* Lava is drawn as a whole pool, see drawLavaPools(). */
    if (cell === 'lava') return '';

    if (cell === 'rock') {
      /* A crag of overlapping boulders, so neighbouring rock cells read as one
         ridge. Tones: dark body, mid body, light lit edge. */
      var rx = x * CELL;
      var ry = y * CELL;
      var rr = seeded(x * 91 + y * 17 + 3);
      var boulders = [
        [0.30, 0.70, 0.33], [0.68, 0.74, 0.30], [0.50, 0.40, 0.30],
        [0.19, 0.36, 0.21], [0.81, 0.38, 0.22]
      ];
      var tone = [['#55616d', '#9fb0bd'], ['#495460', '#8b98a4'], ['#64717d', '#aebbc7']];
      var crag = ['<path d="' + jagged(rx + CELL / 2, ry + CELL / 2, CELL * 0.74,
        seeded(x * 13 + y * 29 + 7), 10) + '" fill="#6b2e22" fill-opacity="0.4"/>'];

      boulders.forEach(function (spot, k) {
        var cxp = rx + (spot[0] + (rr() - 0.5) * 0.07) * CELL;
        var cyp = ry + (spot[1] + (rr() - 0.5) * 0.07) * CELL;
        var rad = spot[2] * CELL * (0.92 + rr() * 0.22);
        var pts = [];
        for (var a = 0; a < 5; a++) {
          var ang = -Math.PI / 2 + a * Math.PI * 2 / 5 + (rr() - 0.5) * 0.3;
          var r2 = rad * (0.74 + rr() * 0.42);
          pts.push([cxp + Math.cos(ang) * r2, cyp + Math.sin(ang) * r2 * 0.92]);
        }
        var poly = pts.map(function (pt) {
          return pt[0].toFixed(1) + ' ' + pt[1].toFixed(1);
        }).join('L');
        var t = tone[k % tone.length];

        crag.push('<path d="M' + poly + 'Z" fill="' + t[0] +
          '" stroke="#1d242b" stroke-width="0.7" stroke-linejoin="round"/>');
        crag.push('<path d="M' + pts[4][0].toFixed(1) + ' ' + pts[4][1].toFixed(1) +
          'L' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1) +
          'L' + pts[1][0].toFixed(1) + ' ' + pts[1][1].toFixed(1) + '"' +
          ' fill="none" stroke="' + t[1] + '" stroke-width="0.9" stroke-opacity="0.6"' +
          ' stroke-linejoin="round"/>');
      });

      return crag.join('');
    }

    if (cell === 'oil') return cellRect(x, y, '#000000');

    var info = SW.CELLS[cell.colour];
    if (!info || !info.colour) return '';

    return drawRune(x, y, cx, cy, info.colour, cell.dir || 0);
  }

  /* --------------------------------------------------------------- plate -- */

  function renderTile(tile, options) {
    options = options || {};
    var face = options.face === 'back' ? 'back' : 'front';
    var rot = ((options.rot | 0) % 4 + 4) % 4;
    var grid = tile[face];
    var id = 'sw' + ++uid;
    var pal = FACE[face];
    var body = [];

    body.push(groundTexture(face, hash(tile.id + face)));

    var hasLava = false;
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        if (grid[y][x] === 'lava') { hasLava = true; continue; }
        body.push(drawCell(grid[y][x], x, y, face));
      }
    }

    /* Lava last, so a pool can overrun the ground beside it. */
    if (hasLava) body.push(drawLavaPools(grid, face));

    /* Energy lines feed the rune stones on the back of a plate. They run along
       the grid, so they sit on top of the ground but under the pieces. */
    if (face === 'back' && tile.lasers) {
      for (var li = 0; li < tile.lasers.length; li++) {
        body.push(drawLaser(tile.lasers[li], hash(tile.id + 'laser' + li)));
      }
    }

    (options.pieces || []).forEach(function (p) {
      var def = SW.PIECES[p.type] || { w: 1, h: 1 };
      var r = ((p.rot | 0) % 4 + 4) % 4;
      var fw = (r % 2) ? def.h : def.w;
      var fh = (r % 2) ? def.w : def.h;
      body.push(renderPiece(p.type, p.x, p.y, def.w, def.h, r, fw, fh));
    });

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img"' +
      ' aria-label="Tile ' + tile.id + ' (' + face + ')">' +
      '<defs>' +
        '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0.35" y2="1">' +
          '<stop offset="0" stop-color="' + pal.top + '"/>' +
          '<stop offset="1" stop-color="' + pal.bottom + '"/>' +
        '</linearGradient>' +
        '<clipPath id="' + id + '">' +
          '<rect x="0.8" y="0.8" width="118.4" height="118.4" rx="5"/>' +
        '</clipPath>' +
      '</defs>' +
      '<rect x="0.8" y="0.8" width="118.4" height="118.4" rx="5" fill="url(#' + id + 'g)"/>' +
      '<g clip-path="url(#' + id + ')">' +
        '<g transform="rotate(' + rot * 90 + ' 60 60)">' + body.join('') + '</g>' +
      '</g>' +
      '<rect x="0.8" y="0.8" width="118.4" height="118.4" rx="5" fill="none"' +
        ' stroke="' + pal.edge + '" stroke-width="1.6"/>' +
      '</svg>';
  }

  /* Square stone rose with four coloured needles, as in the original tool:
     north red, east green, south orange, west blue. */
  function renderCompass(step) {
    var deg = ((step | 0) % 4 + 4) % 4 * 90;
    return '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<rect x="3" y="3" width="74" height="74" rx="7" fill="#828990"' +
      ' stroke="#242830" stroke-width="2.4"/>' +
      '<rect x="9" y="9" width="62" height="62" rx="4" fill="#9ba2aa"' +
      ' stroke="#4d535b" stroke-width="1.3"/>' +
      '<g transform="rotate(' + deg + ' 40 40)" stroke="#242830" stroke-width="0.9"' +
      ' stroke-linejoin="round">' +
        '<polygon points="40,13 48,40 40,34 32,40" fill="#cf2b2b"/>' +
        '<polygon points="67,40 40,48 46,40 40,32" fill="#2fae4a"/>' +
        '<polygon points="40,67 48,40 40,46 32,40" fill="#e8961e"/>' +
        '<polygon points="13,40 40,48 34,40 40,32" fill="#2f6fd0"/>' +
      '</g>' +
      '<rect x="35.5" y="35.5" width="9" height="9" rx="1.8" fill="#2b2f36"' +
      ' stroke="#dfe4ea" stroke-width="1"/>' +
      '</svg>';
  }

  SW.renderCompass = renderCompass;
  SW.renderTile = renderTile;
  SW.renderPiece = renderPiece;
  SW.renderIcon = renderIcon;
  SW.renderCell = drawCell;
})(window);
