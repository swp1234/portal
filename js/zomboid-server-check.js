/* Project Zomboid server file checker: /portal/tools/<lang>/zomboid-server-check.html. The first half (reading files) also runs in
   scripts/verify-zomboid.js. Files are read in the browser only: nothing here sends, stores or reports what they hold. */
(function (root) {
  'use strict';
  var SECRET = /^(Password|RCONPassword|DiscordToken|WebhookAddress|DiscordChatChannel|DiscordLogChannel|DiscordCommandChannel|server_browser_announced_ip)$/;
  var TABLES = { ZombieLore: 1, ZombieConfig: 1, MultiplierConfig: 1, Map: 1, Basement: 1 };
  var CROWD = { 1: 2.5, 2: 1.6, 3: 1.2, 4: 0.65, 5: 0.15, 6: 0 }; // the pairs the game's own comment gives

  function table(text) {
    var o = {};
    text.split('\n').forEach(function (l) { var p = l.split(' '); o[p[0]] = { type: p[1], def: p[2], min: Number(p[3]), max: Number(p[4]) }; });
    return o;
  }
  function near(name, names) {
    var low = name.toLowerCase(); var best = null; var top = name.length < 7 ? 1 : 2;
    names.forEach(function (n) {
      if (n.toLowerCase() === low) { best = n; top = -1; return; }
      if (top < 0 || Math.abs(n.length - name.length) > top || name.length < 5) return;
      for (var row = [], i = 0; i <= n.length; i++) row[i] = i;
      for (var a = 1; a <= name.length; a++) { var prev = row[0]; row[0] = a; for (var b = 1; b <= n.length; b++) { var keep = row[b]; row[b] = Math.min(row[b] + 1, row[b - 1] + 1, prev + (low[a - 1] === n[b - 1].toLowerCase() ? 0 : 1)); prev = keep; } }
      if (row[n.length] > 0 && row[n.length] <= top) { best = n; top = row[n.length] - 1 || 0.5; }
    });
    return best;
  }
  // Names that only files from before Build 42 have; the limits here do not apply to such a file.
  var OLD_INI = /^(PingFrequency|KickFastPlayers|nightlengthmodifier)$/; var OLD_LUA = /^(XpMultiplier|FoodLoot|WeaponLoot|OtherLoot|CannedFoodLoot|LootRespawn)$/;
  /** A name worth showing: a piece of a password or token that landed on its own line is not one. */
  function safeName(key, val) { return /^[A-Za-z][\w.]{0,60}$/.test(key) && (key.match(/\d/g) || []).length < 4 && val[0] !== '='; }
  /** Steam IDs, addresses and home folders are left out of everything that is shown or copied. */
  function mask(s) { return String(s).replace(/7656119\d{10}/g, '…').replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, '…').replace(/([\\/](?:Users|home)[\\/])[^\\/]+/gi, '$1…'); }
  function lineAt(text, pos) { for (var n = 1, i = text.indexOf('\n'); i >= 0 && i < pos; i = text.indexOf('\n', i + 1)) n++; return n; }

  /** What is wrong with one value: null, or { code, fix, ... }. `lua` files are stricter about true and false. */
  function judge(opt, raw, lua) {
    if (opt.type === 's') return null;
    var quoted = /^(["']).*\1$/.test(raw); var v = quoted ? raw.slice(1, -1) : raw; var num = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(v) ? Number(v) : NaN;
    if (opt.type === 'b') {
      if (lua ? (quoted ? /^(true|false|0|1)$/i.test(v) : /^(true|false)$/.test(v)) : /^(true|false|0|1)$/i.test(raw)) return null;
      var word = v.trim().toLowerCase(); var yes = /^(true|yes|on|1)\b/.test(word) || (lua && num > 0); var no = /^(false|no|off)\b/.test(word) || num === 0;
      return { code: 'bool', fix: yes ? 'true' : no ? 'false' : null };
    }
    if (isNaN(num) || (quoted && !lua)) {
      var m = v.match(/^\s*([+-]?\d+)[.,]?(\d*)/); var got = m && Number(m[1] + (m[2] ? '.' + m[2] : ''));
      if (m && got >= opt.min && got <= opt.max && (opt.type === 'd' || !m[2]) && !/^\s*[+-]?\d+,\d{3}\b/.test(v) && (/^\s*[+-]?\d+([.,]\d+)?\s*([#;]|--|$)/.test(v))) return { code: 'number', fix: String(got) };
      return { code: 'number', fix: null };
    }
    var cut = opt.type === 'd' ? num : Math.trunc(num);
    if (cut < opt.min || cut > opt.max) return { code: 'range', fix: String(cut < opt.min ? opt.min : opt.max), min: opt.min, max: opt.max };
    return null;
  }

  // ---- <server>.ini -----------------------------------------------------------------------------
  function readIni(text, opts) {
    var out = { type: 'ini', items: [], edits: [], v: {}, count: 0 }; var names = Object.keys(opts); var pos = 0; var seen = {}; var unknown = [];
    function add(level, code, line, o, edit) { o = o || {}; o.level = level; o.code = code; o.line = line; o.fixed = !!edit; out.items.push(o); if (edit) out.edits.push(edit); }
    text.split('\n').forEach(function (full, i) {
      var at = pos; pos += full.length + 1; var n = i + 1; var lead = full.match(/^[\s\uFEFF]*/)[0].length; var s = full.slice(lead).replace(/\s+$/, '');
      if (!s || s[0] === '#') return;
      var eq = s.indexOf('='); if (eq < 0) { add('check', 'noEquals', n); return; }
      if (eq === 0) { add('stop', 'emptyKey', n, {}, { a: at + lead, b: at + lead, s: '#' }); return; }
      var key = s.slice(0, eq); var val = s.slice(eq + 1); var va = at + lead + eq + 1; var ve = va + val.length;
      if (key === 'Version') return;
      if (/^AntiCheatProtectionType\d/.test(key)) { out.old = true; return; }
      var name = key; var opt = Object.prototype.hasOwnProperty.call(opts, key) ? opts[key] : null;
      if (!opt) {
        var trimmed = key.trim(); name = Object.prototype.hasOwnProperty.call(opts, trimmed) ? trimmed : near(trimmed, names);
        if (!name) { if (OLD_INI.test(trimmed)) out.old = true; if (safeName(trimmed, val)) unknown.push(trimmed.slice(0, 40)); return; }
        var sure = name.toLowerCase() === trimmed.toLowerCase();
        add('reset', 'name', n, { name: trimmed.slice(0, 40), want: name }, sure ? { a: at + lead, b: at + lead + eq, s: name } : null);
        if (!sure) return; opt = opts[name];
      }
      out.count++;
      var bad = judge(opt, val, false);
      if (bad && bad.code === 'range' && /^(DefaultPort|UDPPort|RCONPort|ResetID)$/.test(name)) bad.fix = null; // a made-up port or world number is worse than none
      if (bad) add('reset', bad.code, n, { name: name, value: val.slice(0, 40), want: bad.fix, min: bad.min, max: bad.max, type: opt.type, where: bad.code === 'range' && bad.fix === null ? 'own' : '' }, bad.fix === null ? null : { a: va, b: ve, s: bad.fix, range: bad.code === 'range' });
      if (seen[name] && seen[name].val !== val) add('check', 'twice', n, { name: name, first: seen[name].line });
      if (!bad) { seen[name] = { val: val, line: n, a: va, b: ve }; out.v[name] = seen[name]; }
    });
    if (out.old) { out.items = out.items.filter(function (x) { return x.code !== 'range'; }); out.edits = out.edits.filter(function (e) { return !e.range; }); }
    if (unknown.length) add('note', 'unknown', 0, { list: unknown });
    lists(out, add);
    return out;
  }
  function split(v) { return (v || '').split(';').map(function (x) { return x.replace(/\\/g, '').trim(); }).filter(Boolean); }
  function lists(out, add) {
    var M = out.v.Mods; var W = out.v.WorkshopItems; var P = out.v.Map; var mods = split(M && M.val); var ids = split(W && W.val);
    out.mods = mods; out.ids = ids;
    if (W && ids.some(function (x) { return !/^\d+$/.test(x); })) {
      var urls = W.val.replace(/https?:\/\/[^\s;,]*?[?&]id=(\d+)[^\s;,]*/g, '$1'); var clean = /^[\d\s;,\\]+$/.test(urls) ? urls.match(/\d+/g).join(';') : null;
      add('reset', 'idForm', W.line, { want: clean && clean.slice(0, 120) }, clean ? { a: W.a, b: W.b, s: clean } : null);
      if (clean) out.ids = ids = clean.split(';');
    }
    if (M && !/;/.test(M.val) && /,/.test(M.val) && !/\b(KY|by)\b/.test(M.val)) { 
      // One workshop number and a comma: it may be a single mod whose name has a comma, so the line is only pointed at.
      var parts = M.val.split(',').map(function (x) { return x.trim(); }).filter(Boolean); var many = ids.length !== 1; if (many) mods = out.mods = parts.map(function (x) { return x.replace(/\\/g, ''); });
      add(many ? 'reset' : 'check', 'modComma', M.line, {}, many ? { a: M.a, b: M.b, s: parts.join(';') } : null);
    }
    var digits = mods.filter(function (x) { return /^\d{8,}$/.test(x); }); if (digits.length) add('check', 'modNumber', M.line, { list: digits });
    if (M && W && ids.length && !mods.length) add('reset', 'onlyItems', M.line, { n: ids.length });
    if (M && W && mods.length && !ids.length) add('check', 'onlyMods', W.line, { n: mods.length });
    if (P) {
      var maps = split(P.val); var at = maps.indexOf('Muldraugh, KY');
      if (at < 0) add('check', 'mapNone', P.line); else if (at < maps.length - 1 && !maps.slice(at + 1).every(function (x) { return /, KY$/.test(x); })) add('check', 'mapOrder', P.line, { list: maps.slice(at + 1) });
    }
    var d = out.v.DefaultPort; var u = out.v.UDPPort; if (d && u && Number(d.val) === Number(u.val)) add('stop', 'samePort', u.line, { value: d.val });
  }

  // ---- <server>_SandboxVars.lua ---------------------------------------------------------------------
  function tokens(text) {
    var out = []; var i = 0; var m;
    while (i < text.length) {
      var c = text[i];
      if (/[\s\uFEFF]/.test(c)) { i++; continue; }
      if (c === '-' && text[i + 1] === '-') {
        m = text.slice(i + 2).match(/^\[(=*)\[/); var end = m ? text.indexOf(']' + m[1] + ']', i + 4) : text.indexOf('\n', i);
        i = end < 0 ? text.length : end + (m ? m[1].length + 2 : 0); continue;
      }
      if (c === '[' && (m = text.slice(i, i + 40).match(/^\[(=*)\[/)) && text.indexOf(']' + m[1] + ']', i) > 0) { var z = text.indexOf(']' + m[1] + ']', i) + m[1].length + 2; out.push({ t: 'str', a: i, b: z, s: text.slice(i, z) }); i = z; continue; }
      if (c === '"' || c === "'") {
        var j = i + 1; while (j < text.length && text[j] !== c && text[j] !== '\n') j += text[j] === '\\' ? 2 : 1;
        if (text[j] !== c) { out.push({ t: 'open', a: i, b: Math.min(j, text.length) }); i = j; continue; }
        out.push({ t: 'str', a: i, b: j + 1, s: text.slice(i, j + 1) }); i = j + 1; continue;
      }
      m = text.slice(i, i + 80).match(/^(0x[\da-f]+|(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)/i); if (m) { out.push({ t: 'num', a: i, b: i + m[0].length, s: m[0] }); i += m[0].length; continue; }
      m = text.slice(i, i + 200).match(/^[A-Za-z_]\w*/); if (m) { out.push({ t: 'name', a: i, b: i + m[0].length, s: m[0] }); i += m[0].length; continue; }
      out.push({ t: c, a: i, b: i + 1, s: c }); i++;
    }
    return out;
  }
  function readLua(text, opts) {
    var out = { type: 'lua', items: [], edits: [], v: {}, count: 0, open: {} }; var T = tokens(text); var i = 0; var halt = false; var names = Object.keys(opts); var unknown = []; var broken = 0;
    var closed = false; var moved = false; // an unknown name after a group: with a } too many it may have fallen out of a mod's group, so nothing is repaired by guess
    var WIDE = { '，': ',', '＝': '=', '｛': '{', '｝': '}', '；': ',' };
    // Full-width signs come from Chinese, Japanese and Korean keyboards; the rest of the file is read as if they were right.
    T.forEach(function (k) { if (WIDE[k.t]) { stop('sign', k, { value: k.s, want: WIDE[k.t] }, { a: k.a, b: k.b, s: WIDE[k.t] }); k.t = WIDE[k.t]; k.s = k.t; } });
    function add(level, code, pos, o, edit) { o = o || {}; o.level = level; o.code = code; o.line = pos === null ? 0 : lineAt(text, pos); o.fixed = !!edit; out.items.push(o); if (edit) out.edits.push(edit); }
    function stop(code, tok, o, edit) { broken++; if (edit) edit.stop = true; add('stop', code, tok ? tok.a : text.length, o, edit); }
    function fail(code, tok, o) { stop(code, tok, o); halt = true; }
    function peek(n) { return T[i + (n || 0)] || { t: 'end', a: text.length, b: text.length, s: '' }; }
    function shown(tok) { return (tok.s || text.slice(tok.a, tok.b)).slice(0, 30); }

    function decimal(k) { return k.t === 'num' && T[i - 1] && T[i - 1].t === ',' && T[i - 2] && T[i - 2].t === 'num' && T[i - 1].b === k.a && T[i - 2].b === T[i - 1].a; }
    // A } that comes too early: settings of the same group still follow it. Taken out, the group goes on.
    function early(path, depth) {
      var n = peek(1).t === ',' || peek(1).t === ';' ? 2 : 1; var next = peek(n); if (next.t !== 'name' || peek(n + 1).t !== '=') return false;
      var has = function (x) { return Object.prototype.hasOwnProperty.call(opts, x); };
      var net = T.slice(i + 1).reduce(function (sum, x) { return sum + (x.t === '{' ? 1 : x.t === '}' ? -1 : 0); }, 0); var many = net < 1 - depth; // more } than {
      if (depth === 1 ? !(has(next.s) || TABLES[next.s] || next.s === 'VERSION' || peek(n + 3).t === ',' || many)
        : !(depth === 2 && TABLES[path] && (!has(next.s) || (out.v[next.s] && many)) && (has(path + '.' + next.s) || (path === 'ZombieLore' && next.s === 'Decomp'))) && !(many && n === 1)) return false;
      var before = T[i - 1]; var sep = before.t === ',' || before.t === ';' || before.t === '{' ? '' : ',';
      stop('extra', peek(), {}, (depth === 1 && moved) || (depth === 2 && has(next.s) && has(path + '.' + next.s) && !out.v[next.s]) ? null : { a: peek().a, b: peek(n - 1).b, s: sep }); i += n; return true;
    }
    // Farming is a setting of its own and also one of MultiplierConfig: right after that group closes, nobody can tell which one it is.
    function twoHomes(path) { var x = peek(/^[,;]$/.test(peek().t) ? 1 : 0); return x.t === 'name' && Object.prototype.hasOwnProperty.call(opts, x.s) && Object.prototype.hasOwnProperty.call(opts, path + '.' + x.s); }
    function fields(path, depth) { // after '{'; returns after the matching '}'
      while (!halt) {
        var k = peek();
        if (k.t === 'end') { if (depth === 1 && out.items.every(function (x) { return x.level !== 'stop' || x.fixed; })) { stop('brace', null, {}, { a: text.replace(/\s+$/, '').length, b: text.replace(/\s+$/, '').length, s: '\n}' }); halt = true; } else fail('brace', null); return; }
        if (k.t === '}') { if (early(path, depth)) continue; i++; if (depth === 2) { closed = true; moved = twoHomes(path); } return; }
        if (k.t === ',' || k.t === ';') { fail('spare', k, { value: k.s }); return; }
        if (k.t === 'open') { fail('quote', k); return; }
        if (depth === 2 && TABLES[path] && k.t === 'name' && TABLES[k.s] && peek(1).t === '=' && peek(2).t === '{') { stop('inner', k, { name: path, value: k.s }, { a: T[i - 1].b, b: T[i - 1].b, s: (T[i - 1].t === ',' || T[i - 1].t === '{' ? '' : ',') + '\n    },' }); return 'early'; }
        var name = null; var key = k;
        if (k.t === 'name' && peek(1).t === '=' && peek(2).t === '=' && /^(num|str|name|-)$/.test(peek(3).t)) { add('reset', 'twoEquals', k.a, { name: k.s }, { a: peek(2).a, b: peek(2).b, s: '', stop: true }); name = k.s; i += 3; }
        else if (/^(num|str|\{)$/.test(k.t) && !decimal(k) && (k.t === '{' || peek(1).t === ',' || peek(1).t === ';' || peek(1).t === '}')) { // a list: legal, but not a setting of the game
          if (!path || TABLES[path]) add('check', 'nameless', k.a, { value: k.t === '{' ? '{ }' : shown(k) });
          i++; if (k.t === '{') { fields((path ? path + '.' : '') + '#', depth + 1); if (halt) return; } if (peek().t === ',' || peek().t === ';') i++; continue;
        }
        else if (k.t === 'name' && peek(1).t === '=') { name = k.s; i += 2; }
        else if (k.t === '[' && peek(1).t === 'str' && peek(2).t === ']' && peek(3).t === '=') { name = peek(1).s.slice(1, -1); i += 4; }
        else if (k.t === 'name' && peek(1).t === ':') { stop('equals', k, { name: k.s }, { a: peek(1).a, b: peek(1).b, s: ' =' }); name = k.s; i += 2; }
        else if (k.t === 'name' && !/^(true|false|nil)$/.test(k.s) && /^(num|str|\{)$/.test(peek(1).t)) { stop('equals', k, { name: k.s }, { a: k.b, b: k.b, s: ' =' }); name = k.s; i += 1; }
        else if (decimal(k)) {
          var last = out.last; add('reset', 'decimal', k.a, { name: last && last.name, value: T[i - 2].s + ',' + k.s, want: T[i - 2].s + '.' + k.s }, { a: T[i - 1].a, b: T[i - 1].b, s: '.', stop: true });
          if (last) { out.items = out.items.filter(function (x) { return x !== last.item; }); out.edits = out.edits.filter(function (x) { return x !== last.edit; }); }
          i++; if (peek().t === ',') i++; continue;
        } else { fail(k.t === 'name' || k.t === 'num' || k.t === 'str' || k.t === '{' ? 'loose' : 'sign', k, { value: shown(k) }); return; }
        var full = path ? path + '.' + name : name; var v = peek();
        if (v.t === '{') { i++; out.open[full] = v.b; if (fields(full, depth + 1) === 'early') continue; if (halt) return; }
        else {
          var a = v.a; if (v.t === '-' || v.t === '+') { i++; v = peek(); }
          if (v.t === 'open') { fail('quote', v, { name: name }); return; }
          if (v.t !== 'num' && v.t !== 'str' && v.t !== 'name') { fail('noValue', key, { name: name }); return; }
          i++; value(full, name, path, key, a, v.b, text.slice(a, v.b), v.t);
        }
        var e = peek();
        if (e.t === ',' || e.t === ';') i++;
        else if (e.t === '}' || e.t === 'end') continue;
        else if ((e.t === 'name' && !/^(and|or|then|do|end|if|else|function|local|return)$/.test(e.s) && lineAt(text, e.a) > lineAt(text, T[i - 1].b)) || (e.t === '[' && peek(1).t === 'str')) stop('comma', T[i - 1], { name: name }, { a: T[i - 1].b, b: T[i - 1].b, s: ',' });
        else { fail(e.t === 'open' ? 'quote' : 'sign', e, { value: shown(e) }); return; }
      }
    }
    function value(full, name, path, key, a, b, raw, kind) {
      out.last = null;
      if (full === 'VERSION') { out.version = kind === 'num' ? Number(raw) : 0; return; }
      if (path && !TABLES[path]) return; // settings that a mod adds
      var opt = Object.prototype.hasOwnProperty.call(opts, full) ? opts[full] : null; var want = full; var edit = null;
      if (!opt) {
        want = near(name, names.filter(function (n) { return path ? n.indexOf(path + '.') === 0 : n.indexOf('.') < 0; }).map(function (n) { return n.split('.').pop(); })); if (want && path) want = path + '.' + want;
        if (!want) { unknown.push(full.slice(0, 50)); if (!path && closed) moved = true; return; }
        var sure = want.toLowerCase() === full.toLowerCase(); add('reset', 'name', key.a, { name: name.slice(0, 40), want: want.split('.').pop() }, sure ? { a: key.a, b: key.b, s: want.split('.').pop() } : null);
        if (!sure) return; opt = opts[want];
      }
      out.count++;
      var bad = kind === 'name' && !/^(true|false)$/.test(raw) ? { code: 'word', fix: opt.type === 'b' && /^(true|yes|on)$/i.test(raw) ? 'true' : opt.type === 'b' && /^(false|no|off)$/i.test(raw) ? 'false' : null } : judge(opt, raw, true);
      if (out.v[want] && out.v[want].val !== raw) add('check', 'twice', key.a, { name: name, first: out.v[want].line });
      if (bad) {
        edit = bad.fix === null ? null : { a: a, b: b, s: bad.fix };
        add('reset', bad.code, a, { name: name, value: raw.slice(0, 40), want: bad.fix, min: bad.min, max: bad.max, type: opt.type }, edit); out.last = { name: name, item: out.items[out.items.length - 1], edit: edit };
      } else out.last = { name: name };
      out.v[want] = { val: raw, a: a, b: b, line: lineAt(text, a), bad: !!bad };
    }

    while (i < T.length && !(T[i].t === 'name' && T[i].s === 'SandboxVars' && peek(1).t === '=')) i++;
    if (i >= T.length) { i = 0; add('stop', 'noTable', 0); return out; }
    i += 2; if (peek().t !== '{') { fail('noTable', peek()); return out; }
    out.root = peek().b; i++; fields('', 1);
    if (!halt && i < T.length) { var x = peek(); if (x.t === '}' && T.length === i + 1) stop('extra', x, {}, moved ? null : { a: x.a, b: x.b, s: '' }); else if (x.t !== ';' && x.t !== 'name') stop('extra', x); }
    out.halt = halt; out.broken = broken; if (out.version === undefined && unknown.some(function (n) { return OLD_LUA.test(n); })) out.version = 0;
    if (!halt && out.version === undefined) add('check', 'noVersion', null, {}, { a: out.root, b: out.root, s: '\n    VERSION = 6,' });
    if (out.version !== undefined && out.version < 6) { // an older file: limits and names of Build 42 do not apply to it
      out.old = true; out.items = out.items.filter(function (y) { return y.level === 'stop' || y.code === 'decimal' || y.code === 'twoEquals'; }); out.edits = out.edits.filter(function (y) { return y.stop; });
    } else {
      if (unknown.length) add('note', 'unknown', null, { list: unknown });
      var z = out.v.Zombies; var p = out.v['ZombieConfig.PopulationMultiplier'];
      if (z && p && !z.bad && !p.bad && CROWD[Number(z.val)] !== undefined && Math.abs(CROWD[Number(z.val)] - Number(p.val)) > 0.001 && Number(z.val) !== 4) add('check', 'crowd', z.a, { value: z.val, now: p.val, want: String(CROWD[Number(z.val)]) });
    }
    return out;
  }

  // ---- server-console.txt, coop-console.txt ----------------------------------------------------------
  var CLIENT = /^[a-z]/; // frameRate and the like belong to the game's own options, not to the server
  var SIGNS = [
    ['stop', 'logLua', /Exiting due to errors loading\s*(\S.*)?/, function (m) { return { value: (m[1] || '').replace(/^.*[\\/]/, '').slice(0, 80) }; }],
    ['stop', 'logPort', /RakNet\.Startup\(\) return code: ([1-9]\d*) |Connection Startup Failed\. Code: (\d+)/, function (m) { return { value: m[1] || m[2] }; }],
    ['stop', 'logMemory', /java\.lang\.OutOfMemoryError/],
    ['stop', 'logScript', /World loading could not proceed/],
    ['stop', 'logNewer', /savefile appears to be from a newer version/],
    ['stop', 'logSteam', /Failed to connect to Steam servers/],
    ['stop', 'logDownload', /Workshop:\s+onItemNotDownloaded\s+itemID=(\d+)|Workshop:\s+GetItemInstallFolder\(\) failed ID=(\d+)/, function (m) { return { id: m[1] || m[2] }; }],
    ['reset', 'logMod', /required mod "([^"]{1,120})" not found/, function (m) { return { id: m[1].replace(/\\/g, '') }; }],
    ['reset', 'logRange', /ConfigOption\.setValue\(\) "([^"]{1,60})" (\S+) is (?:less than min|greater than max)=(\S+)/, function (m) { return SECRET.test(m[1]) || CLIENT.test(m[1]) ? null : { id: m[1], name: m[1], value: m[2].slice(0, 30), want: m[3] }; }],
    ['reset', 'logParse', /ConfigOption\.parse\(\) "([^"]{1,60})" string="([^"]*)"/, function (m) { return SECRET.test(m[1]) || CLIENT.test(m[1]) ? null : { id: m[1], name: m[1], value: m[2].slice(0, 30) }; }],
    ['check', 'logUpdate', /CheckModsNeedUpdate: Mods need update/]
  ];
  function readLog(text) {
    var out = { type: 'log', items: [], edits: [], v: {}, started: false }; var found = {}; var mods = {};
    text.split('\n').forEach(function (l, i) {
      l = l.slice(0, 2000);
      if (/\*\*\* SERVER STARTED \*\*\*/.test(l)) out.started = true;
      SIGNS.forEach(function (s) {
        var m = l.match(s[2]); if (!m) return; var o = s[3] ? s[3](m) : {}; if (!o) return; var k = s[1] + (o.id || '');
        if (found[k]) { found[k].times++; return; }
        o.level = s[0]; o.code = s[1]; o.line = i + 1; o.times = 1; found[k] = o; out.items.push(o);
      });
      var f = l.match(/line # \d+ \| MOD: ([^|]{1,80}?)\.?\s*$/); if (f) { mods[f[1]] = mods[f[1]] || { line: i + 1, n: 0 }; mods[f[1]].n++; }
    });
    var list = Object.keys(mods).sort(function (a, b) { return mods[a].line - mods[b].line; }); if (list.length) out.items.push({ level: 'check', code: 'logStack', line: mods[list[0]].line, list: list.slice(0, 12) });
    if (out.started) out.items.forEach(function (x) { if (x.level === 'stop') x.level = 'check'; });
    return out;
  }

  function kind(text, file) {
    if (/SandboxVars\s*=/.test(text) || /_SandboxVars\.lua$/i.test(file || '')) return 'lua';
    if (/^\uFEFF?\s*(\[[^\]\n]*\]\s*)?(LOG|WARN|ERROR|DEBUG|TRACE|NOISE)\s*:/m.test(text) || /SERVER STARTED|Exiting due to errors|Normal ?Termination/i.test(text) || /console.*\.txt$|_DebugLog/i.test(file || '')) return 'log';
    if (/^\uFEFF?\s*[A-Za-z_]\w*\s*=/m.test(text) && !/\bfunction\b/.test(text)) return 'ini';
    return null;
  }
  function read(text, file, D) { var k = kind(text, file); var o = k === 'lua' ? readLua(text, D.lua) : k === 'log' ? readLog(text) : k === 'ini' ? readIni(text, D.ini) : null; if (o) { o.text = text; o.file = file || ''; } return o; }
  /** What only shows when two files are side by side. */
  function cross(docs) {
    var ini = docs.ini; var log = docs.log; if (!ini || !log) return;
    log.items.forEach(function (x) {
      if (x.code === 'logMod') x.where = ini.mods && ini.mods.indexOf(x.id) >= 0 ? 'listed' : 'dep';
      if (x.code === 'logDownload') x.where = ini.ids && ini.ids.indexOf(x.id) >= 0 ? 'listed' : '';
    });
  }
  /** The parts of one paste that holds the ini and the sandbox file together. */
  function parts(text) {
    var at = text.search(/^[ \t]*SandboxVars\s*=/m); if (at < 0) return [text]; var end = text.slice(at).search(/^\}[ \t]*\r?$/m); end = end < 0 ? text.length : at + end + 1;
    var isIni = function (s) { return /^\s*(PVP|Mods|WorkshopItems|Map|MaxPlayers|DefaultPort|UDPPort|PublicName|PauseEmpty|Open|Public|Password)=/m.test(s); };
    if (isIni(text.slice(0, at))) return [text.slice(0, at), text.slice(at)]; if (isIni(text.slice(end))) return [text.slice(0, end), text.slice(end).replace(/^\s+/, '')]; return [text];
  }
  function apply(text, edits) {
    if (/\r\n/.test(text)) edits = edits.map(function (e) { return { a: e.a, b: e.b, s: e.s.replace(/\r?\n/g, '\r\n') }; });
    return edits.slice().sort(function (a, b) { return b.a - a.a || b.b - a.b; }).reduce(function (s, e) { return s.slice(0, e.a) + e.s + s.slice(e.b); }, text);
  }
  /** The file with one sandbox setting changed, or added when it is missing. */
  function put(text, name, val, D) {
    var o = readLua(text, D.lua); if (o.halt || o.broken || o.root === undefined) return null;
    if (o.v[name]) return apply(text, [{ a: o.v[name].a, b: o.v[name].b, s: val }]);
    var p = name.split('.'); if (p.length === 1) return apply(text, [{ a: o.root, b: o.root, s: '\n    ' + name + ' = ' + val + ',' }]);
    if (o.open[p[0]] !== undefined) return apply(text, [{ a: o.open[p[0]], b: o.open[p[0]], s: '\n        ' + p[1] + ' = ' + val + ',' }]);
    return apply(text, [{ a: o.root, b: o.root, s: '\n    ' + p[0] + ' = {\n        ' + p[1] + ' = ' + val + ',\n    },' }]);
  }
  var API = { table: table, near: near, judge: judge, readIni: readIni, readLua: readLua, readLog: readLog, kind: kind, read: read, cross: cross, parts: parts, mask: mask, apply: apply, put: put, CROWD: CROWD };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }

  // ---- page ---------------------------------------------------------------------------------------
  var $ = function (id) { return document.getElementById(id); }; var data = JSON.parse($('zc-text').textContent); var t = data.t; var D = { ini: table(data.ini), lua: table(data.lua) };
  var docs = {}; var sent = {}; var lang = document.documentElement.lang; var ORDER = ['log', 'lua', 'ini'];
  function track(name) { if (sent[name] || typeof gtag !== 'function') return; sent[name] = 1; gtag('event', name, { content_language: lang }); }
  var timer; function say(s) { var b = $('zc-toast'); b.textContent = s; b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(function () { b.classList.remove('is-on'); }, 3500); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function fill(s, x) { return mask(s.replace(/\{(\w+)\}/g, function (_, k) { var v = x[k]; return Array.isArray(v) ? v.slice(0, 12).join(', ') + (v.length > 12 ? ' …' : '') : v === undefined || v === null || v === '' ? '?' : String(v); })); }
  function words(x) { var m = t.msg[x.code]; var how = (x.where && m[2] && m[2][x.where]) || m[1]; return [fill(m[0], x), fill(how, x)]; }
  function name(doc) { return doc.file ? mask(doc.file) : t.kinds[doc.type]; }

  function draw() {
    var have = ORDER.filter(function (k) { return docs[k]; }); cross(docs);
    var box = $('zc-files'); box.textContent = '';
    have.forEach(function (k) { var b = el('button', 'zc-chip', name(docs[k]) + '  ×'); b.type = 'button'; b.setAttribute('aria-label', fill(t.remove, { value: name(docs[k]) })); b.onclick = function () { delete docs[k]; draw(); $('zc-pick').focus(); }; box.appendChild(b); });
    $('zc-out').hidden = !have.length; if (!have.length) return;
    var all = []; have.forEach(function (k) { docs[k].items.forEach(function (x) { all.push({ x: x, doc: docs[k] }); }); });
    var stops = all.filter(function (y) { return y.x.level === 'stop'; }).length; var resets = all.filter(function (y) { return y.x.level === 'reset'; }).length; var checks = all.filter(function (y) { return y.x.level === 'check'; }).length;
    $('zc-sum').textContent = stops ? fill(t.sumStop, { n: stops }) : resets ? fill(t.sumReset, { n: resets }) : checks ? fill(t.sumCheck, { n: checks }) : docs.log && !docs.log.started && !docs.lua && !docs.ini ? t.sumUnknown : t.sumOk;
    var notes = []; if (docs.log) notes.push(docs.log.started ? t.started : t.notStarted); if ((docs.lua && docs.lua.old) || (docs.ini && docs.ini.old)) notes.push(t.old); if (docs.lua && docs.lua.halt) notes.push(t.halt);
    if (docs.log && !docs.lua && !docs.ini) notes.push(t.addFiles); if (!docs.log && !stops) notes.push(t.addLog);
    var nb = $('zc-notes'); nb.textContent = ''; notes.forEach(function (s) { nb.appendChild(el('p', 'zc-note', s)); });
    var list = $('zc-list'); list.textContent = '';
    ['stop', 'reset', 'check', 'note'].forEach(function (lv) {
      var mine = all.filter(function (y) { return y.x.level === lv; }); if (!mine.length) return;
      list.appendChild(el('h3', 'zc-h', fill(t.levels[lv], { n: mine.length }))); var ol = el('ol', 'zc-items');
      mine.slice(0, 80).forEach(function (y) {
        var li = el('li', 'zc-item is-' + lv); var w = words(y.x);
        li.appendChild(el('span', 'zc-where', name(y.doc) + (y.x.line ? ' · ' + fill(t.line, { n: y.x.line }) : ''))); li.appendChild(el('strong', '', w[0])); li.appendChild(el('p', '', w[1]));
        if (y.x.fixed && !y.doc.bytes) li.appendChild(el('span', 'zc-tag', t.fixed)); ol.appendChild(li);
      });
      list.appendChild(ol); if (mine.length > 80) list.appendChild(el('p', 'zc-note', fill(t.more, { n: mine.length - 80 })));
    });
    var acts = $('zc-fix'); acts.textContent = '';
    ['lua', 'ini'].forEach(function (k) {
      var d = docs[k]; if (!d || !d.edits.length) return; if (d.bytes) { acts.appendChild(el('p', 'zc-note', t.encoding)); return; }
      var b = el('button', 'zc-btn is-main', fill(t.getFixed, { value: name(d), n: d.edits.length })); b.type = 'button'; b.onclick = function () { save(d.file || (k === 'lua' ? 'servertest_SandboxVars.lua' : 'servertest.ini'), apply(d.text, d.edits)); }; acts.appendChild(b);
    });
    if (acts.children.length && !(acts.children.length === 1 && acts.firstChild.tagName === 'P')) acts.appendChild(el('p', 'zc-note', t.backup));
    mine();
  }
  function save(file, text) { var a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = file; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); track('zomboid_file_save'); say(fill(t.saved, { value: file })); }
  function take(text, file, jump, sample) {
    var o = read(text, file, D); if (!o) { say(t.badFile); return false; }
    if (o.type !== 'log' && /\uFFFD/.test(text)) o.bytes = true; docs[o.type] = o; draw(); if (!sample) track('zomboid_check_run'); if (jump) $('zc-sum').scrollIntoView({ block: 'start' }); return true;
  }
  $('zc-pick').addEventListener('change', function () {
    var files = [].slice.call(this.files); var left = files.length; var good = 0; this.value = '';
    files.forEach(function (f) {
      if (f.size > 60e6) { say(t.tooBig); left--; return; }
      var r = new FileReader(); r.onload = function () { if (take(String(r.result), f.name, false)) good++; if (!--left && good) $('zc-sum').scrollIntoView({ block: 'start' }); }; r.onerror = function () { left--; say(t.badFile); }; r.readAsText(f);
    });
  });
  $('zc-run').addEventListener('click', function () { var s = $('zc-paste').value; if (!s.trim()) { say(t.empty); $('zc-paste').focus(); return; } if (parts(s).map(function (x) { return take(x, '', true); }).some(Boolean)) $('zc-paste').value = ''; });
  $('zc-demo').addEventListener('click', function () { docs = {}; Object.keys(data.demo).forEach(function (f) { take(data.demo[f], f, false, true); }); $('zc-sum').scrollIntoView({ block: 'start' }); });
  $('zc-copy').addEventListener('click', function () {
    var s = [$('zc-sum').textContent]; [].forEach.call(document.querySelectorAll('.zc-item'), function (li) { s.push('- ' + [].map.call(li.children, function (c) { return c.textContent; }).join(' / ')); }); s.push(location.origin + location.pathname);
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(s.join('\n')) : Promise.reject()).then(function () { say(t.copied); }, function () { say(t.noCopy); });
  });

  // Common choices: written into the loaded file, or into a short new one (the server fills in everything that is missing).
  function picks() { return [].slice.call(document.querySelectorAll('[data-set]')); }
  function made() {
    var own = docs.lua && !docs.lua.old ? apply(docs.lua.text, docs.lua.edits) : null; if (own && readLua(own, D.lua).items.some(function (x) { return x.level === 'stop'; })) own = null;
    var text = own || 'SandboxVars = {\n    VERSION = 6,\n}\n'; var n = 0;
    picks().forEach(function (s) { if (!s.value) return; n++; s.dataset.set.split(',').forEach(function (k, i) { text = put(text, k, s.value.split('/')[i], D); }); });
    return { text: text, n: n, own: !!own };
  }
  function mine() { var m = made(); $('zc-own').textContent = m.own ? fill(t.setOwn, { value: name(docs.lua) }) : docs.lua && !docs.lua.old ? t.setBroken : t.setNew; $('zc-make').disabled = !m.n; }
  picks().forEach(function (s) { s.addEventListener('change', mine); });
  $('zc-make').addEventListener('click', function () { var m = made(); if (m.n) save(m.own && docs.lua.file ? docs.lua.file : 'servertest_SandboxVars.lua', m.text); });
  mine();
})(typeof window !== 'undefined' ? window : this);
