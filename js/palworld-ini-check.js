// Reads a PalWorldSettings.ini that the visitor pastes, says what may stop it from being applied and writes a mended copy.
// Everything happens in this page: the file is not stored, not sent, and passwords are never drawn on the screen.
(function () {
  'use strict';
  // ---- names -------------------------------------------------------------------------------------------------
  // From the 1.0 sample file and the 1.1.0 server docs. A name that is not here is left alone.
  var STR = 'ServerName ServerDescription AdminPassword ServerPassword PublicIP Region BanListURL RandomizerSeed AdditionalDropItemWhenPlayerKillingInPvPMode'.split(' ');
  var LIST = 'CrossplayPlatforms DenyTechnologyList'.split(' ');
  var ENUM = { Difficulty: 0, AllowConnectPlatform: 0, RandomizerType: ['None', 'Region', 'All'], DeathPenalty: ['None', 'Item', 'ItemAndEquipment', 'All'], LogFormatType: ['Text', 'Json'] };
  var BOOL = ('bIsRandomizerPalLevelRandom bEnablePlayerToPlayerDamage bEnableFriendlyFire bEnableInvaderEnemy bActiveUNKO bEnableAimAssistPad bEnableAimAssistKeyboard bAutoResetGuildNoOnlinePlayers bIsMultiplay bIsPvP bHardcore bPalLost bCharacterRecreateInHardcore bCanPickupOtherGuildDeathPenaltyDrop bEnableNonLoginPenalty bEnableFastTravel bEnableFastTravelOnlyBaseCamp bIsStartLocationSelectByMap bExistPlayerAfterLogout bEnableDefenseOtherGuildPlayer bInvisibleOtherGuildBaseCampAreaFX bBuildAreaLimit bAllowClientMod RCONEnabled bUseAuth RESTAPIEnabled bShowPlayerList bIsUseBackupSaveData bIsShowJoinLeftMessage EnablePredatorBossPal bAllowGlobalPalboxExport bAllowGlobalPalboxImport bDisplayPvPItemNumOnWorldMap_BaseCamp bDisplayPvPItemNumOnWorldMap_Player bAdditionalDropItemWhenPlayerKillingInPvPMode bEnableVoiceChat bAllowEnhanceStat_Health bAllowEnhanceStat_Attack bAllowEnhanceStat_Stamina bAllowEnhanceStat_Weight bAllowEnhanceStat_WorkSpeed bEnableBuildingPlayerUIdDisplay bAllowEnemyCampSpawnNearBaseCamp').split(' ');
  var NUM = ('DayTimeSpeedRate NightTimeSpeedRate ExpRate PalCaptureRate PalSpawnNumRate PalDamageRateAttack PalDamageRateDefense PlayerDamageRateAttack PlayerDamageRateDefense PlayerStomachDecreaceRate PlayerStaminaDecreaceRate PlayerAutoHPRegeneRate PlayerAutoHpRegeneRateInSleep PalStomachDecreaceRate PalStaminaDecreaceRate PalAutoHPRegeneRate PalAutoHpRegeneRateInSleep BuildObjectHpRate BuildObjectDamageRate BuildObjectDeteriorationDamageRate CollectionDropRate CollectionObjectHpRate CollectionObjectRespawnSpeedRate EnemyDropItemRate DropItemMaxNum PhysicsActiveDropItemMaxNum DropItemMaxNum_UNKO BaseCampMaxNum BaseCampWorkerMaxNum DropItemAliveMaxHours AutoResetGuildTimeNoOnlinePlayers GuildPlayerMaxNum BaseCampMaxNumInGuild PalEggDefaultHatchingTime WorkSpeedRate AutoSaveSpan ItemWeightRate CoopPlayerMaxNum ServerPlayerMaxNum PublicPort RCONPort RESTAPIPort ChatPostLimitPerMinute SupplyDropSpan MaxBuildingLimitNum MaxBuildingLimitNumPerPlayer ServerReplicatePawnCullDistance EquipmentDurabilityDamageRate ItemContainerForceMarkDirtyInterval PlayerDataPalStorageUpdateCheckTickInterval ItemCorruptionMultiplier MonsterFarmActionSpeedRate FishingDifficultyRate GuildRejoinCooldownMinutes AutoTransferMasterCheckIntervalSeconds AutoTransferMasterThresholdDays MaxGuildsPerFrame BlockRespawnTime RespawnPenaltyDurationThreshold RespawnPenaltyTimeScale AdditionalDropItemNumWhenPlayerKillingInPvPMode VoiceChatMaxVolumeDistance VoiceChatZeroVolumeDistance BuildingNameDisplayCacheTTLSeconds').split(' ');
  // Limits written in the official docs. Others are not checked.
  var RANGE = { BaseCampMaxNumInGuild: [null, 10], BaseCampWorkerMaxNum: [null, 50], ServerReplicatePawnCullDistance: [5000, 15000], FishingDifficultyRate: [0.1, 1] };
  var HEADER = '[/Script/Pal.PalGameWorldSettings]';
  var TYPE = {}; var NAME = {};
  [[STR, 'S'], [LIST, 'L'], [Object.keys(ENUM), 'E'], [BOOL, 'B'], [NUM, 'N']].forEach(function (g) { g[0].forEach(function (k) { TYPE[k] = g[1]; NAME[k.toLowerCase()] = k; }); });
  var known = function (k) { return NAME[k.toLowerCase()]; };
  var typeOf = function (k) { return TYPE[known(k)] || (/^b[A-Z]/.test(k) ? 'B' : ''); };
  function secret(k) { return /pass|pwd|token|secret/i.test(k) || known(k) === 'PublicIP' || /password/i.test(near(k) || ''); }
  function gap(a, b) { // edit distance, given up above 2
    if (Math.abs(a.length - b.length) > 2) return 3;
    var p = []; for (var j = 0; j <= b.length; j++) p[j] = j;
    for (var i = 1; i <= a.length; i++) { var d = p[0]; p[0] = i; for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, d + (a[i - 1] === b[j - 1] ? 0 : 1)); d = t; } }
    return p[b.length];
  }
  function near(k) {
    var a = k.toLowerCase(); if (NAME[a]) return null;
    var best = null; var top = a.length > 7 ? 3 : 2;
    Object.keys(NAME).forEach(function (b) { var g = gap(a, b); if (g < top) { top = g; best = NAME[b]; } });
    return best;
  }

  // ---- reading -----------------------------------------------------------------------------------------------
  var KEYAT = /^([A-Za-z_]\w*)[\s\u200b\ufeff]*([=＝:：])/;
  // What a setting name of a newer version looks like: bNewThing, FutureRate.
  var LIKE = /^(b[A-Z]\w{3,}|[A-Z]\w*[a-z]\w*[A-Z]\w*|[A-Z]\w{7,})$/;
  // Puts text in quotes and keeps what is already escaped.
  var wrap = function (s) { return '"' + s.replace(/\\[\s\S]|\\$|"/g, function (m) { return m === '"' ? '\\"' : m === '\\' ? '\\\\' : m; }) + '"'; };
  var esc = function (s) { return '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };
  var plain = function (raw) { return /^".*"$/s.test(raw) ? raw.slice(1, -1).replace(/\\(["\\])/g, '$1') : raw; };
  function read(source) {
    var issues = {}; var order = [];
    var add = function (id, key) { if (!issues[id]) { issues[id] = []; order.push(id); } key = key || ''; if (issues[id].indexOf(key) < 0) issues[id].push(key); };
    var text = String(source).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
    var m = /^[^\S\n]*(\[[^\]\n]*\])?[^\S\n]*OptionSettings\b/im.exec(text); var head; var i;
    if (m) {
      head = text.slice(0, m.index) + (m[1] ? m[1] + '\n' : ''); i = m.index + m[0].length;
      if (m[1]) add('lineBreak1');
      var o = /^\s*[=＝]?\s*/.exec(text.slice(i))[0]; if (/＝/.test(o)) add('fancy'); i += o.length;
      if (text[i] === '(' || text[i] === '（') { if (text[i] === '（') add('fancy'); i++; } else add('noOpen');
    } else {
      var first = -1; var re = /([A-Za-z_]\w*)[^\S\n]*[=＝]/g; var f;
      while ((f = re.exec(text))) if (known(f[1])) { first = f.index; break; }
      if (first < 0) return null;
      head = text.slice(0, first).replace(/\(\s*$/, ''); i = first; add('noOption');
    }
    // Head: comments and other sections stay, the section line is mended.
    var lines = head.split('\n'); var at = -1;
    lines.forEach(function (l, n) { if (/^\s*\[/.test(l)) at = n; });
    if (/sample of the default|will not be reflected/i.test(head)) add('sample');
    if (at >= 0 && lines[at].trim().toLowerCase() === HEADER.toLowerCase()) head = lines.slice(0, at).concat(lines.slice(at + 1)).join('\n');
    else if (at >= 0 && /PalGameWorldSettings/i.test(lines[at])) { add('badHeader'); lines.splice(at, 1); head = lines.join('\n'); }
    else add('noHeader');
    head = head.replace(/\s*$/, ''); if (head) head += '\n';

    var list = []; var lead = ''; var comma = true; var broken = false;
    var rest = function () { return text.slice(i); };
    var flat = function (s) { return s.replace(/\s*\n\s*/g, function () { broken = true; return ' '; }); };
    // Every "name=" in s that can be the next setting. A name that is not known has to look like one and follow a comma or a new line.
    function names(s) {
      var out = []; var re = /[,，\s]\s*([A-Za-z_]\w*)\s*[=＝]/g; var x;
      while ((x = re.exec(s))) if (known(x[1]) || (LIKE.test(x[1]) && /[,，\n]/.test(x[0].slice(0, x[0].search(/\w/))))) out.push({ i: x.index, k: x[1], known: !!known(x[1]) });
      return out;
    }
    // Where the settings end when a value has no clear end: the bracket at the end of a line, or the end of the text.
    function finish(s) {
      var sec = s.search(/\n\s*\[/); var t = sec < 0 ? s : s.slice(0, sec); var d = 0; var last = -1;
      for (var n = 0; n < t.length; n++) {
        if (t[n] === '(' || t[n] === '（') d++;
        else if (t[n] === ')' || t[n] === '）') { if (/^[^\S\n]*($|\n|;|#|\/\/)/.test(t.slice(n + 1))) { if (d <= 0) return n; if (last < 0) last = n; } if (d > 0) d--; }
      }
      return last >= 0 ? last : t.replace(/\s+$/, '').length;
    }
    // Text up to the end of a value, put in quotes.
    function quoted(seg) {
      if (/^['‘].*['’]$/s.test(seg)) return wrap(seg.slice(1, -1));
      return wrap(seg.replace(/^["“”„＂]/, '').replace(/["“”„＂]$/, ''));
    }
    // Returns { v: the text for the file, hold: left as written because its end is not clear, ends: choices for a password }.
    function value(key, type) {
      i += /^[^\S\n]*/.exec(rest())[0].length;
      var s = rest(); var c = s[0] || ''; var n; var hide = type === 'S' && secret(key);
      var isQ = function (x) { return !!x && '"“”„＂'.indexOf(x) >= 0; };
      var shut = -1; var odd = c !== '"';
      if (isQ(c)) {
        for (n = 1; n < s.length; n++) { if (s[n] === '\\' && n + 1 < s.length) { n++; continue; } if (s[n] === '"' || (odd && isQ(s[n]))) { shut = n; break; } }
        if (shut >= 0) {
          var a = s.slice(shut + 1); var k = /^\s*[,，]*\s*([A-Za-z_]\w*)\s*[=＝]/.exec(a);
          if (/^\s*($|[)）])|^[^\S\n]*\n|^\s*[,，][,，\s]*($|[)）]|;|#|\/\/)/.test(a) || (k && (known(k[1]) || LIKE.test(k[1]) || (!hide && /^\s*[,，]/.test(a))))) {
            i += shut + 1; var was = flat(s.slice(0, shut + 1));
            if (!odd || type !== 'S') return { v: was };
            if (hide) return { v: was, ends: [{ v: quoted(was) }] };
            add('fancy', key); return { v: quoted(was) };
          }
        }
      }
      if (type !== 'S' && (c === '(' || c === '（')) {
        var depth = 0; var q = false; var end = -1;
        for (n = 0; n < s.length; n++) { if (s[n] === '"') q = !q; else if (q) continue; else if (s[n] === '(' || s[n] === '（') depth++; else if ((s[n] === ')' || s[n] === '）') && !--depth) { end = n + 1; break; } }
        if (end > 0 && !names(s.slice(0, end)).some(function (x) { return x.known; })) {
          i += end; var b = s.slice(0, end);
          if (type && /[（），“”]/.test(b)) { add('fancy', key); b = b.replace(/（/g, '(').replace(/）/g, ')').replace(/，/g, ',').replace(/[“”]/g, '"'); }
          return { v: flat(b) };
        }
      }
      var fin = finish(s); var all = names(s).filter(function (x) { return x.i < fin; });
      var first = all.length ? all[0].i : fin; var next = all.filter(function (x) { return x.known; })[0]; var far = next ? next.i : fin;
      if (!type) { // a setting this tool does not know: copied letter for letter
        var bare = /^([\w.+-]*)[)）,，\s]*$/.exec(s.slice(0, first));
        n = bare ? bare[1].length : first; i += n; return { v: flat(s.slice(0, n).trim()) };
      }
      if (type === 'L' && c === '(') { add('list', key); i += first; return { v: '(' + flat(s.slice(1, first)).replace(/[\s,)]+$/, '') + ')' }; }
      if (type === 'S') {
        var one = s.slice(0, first).trim(); var mid = all.filter(function (x) { return x.i < far; });
        if (!isQ(c) && /^[^\s,，()（）"“”„＂'‘’]*$/.test(one)) { i += first; return { v: one }; }
        if (hide) {
          i += far; var after = flat(s.slice(0, far).trim());
          return { v: after, mid: mid.map(function (x) { return x.k; }), ends: mid.concat([{ i: far, k: next ? next.k : '' }]).map(function (x) { return { to: x.k, v: quoted(flat(s.slice(0, x.i).trim())) + flat(s.slice(x.i, far)).trim() }; }) };
        }
        if (mid.length && !isQ(c) && !/[,，()（）"“”]/.test(one)) { i += first; return { v: one }; }
        var seg = s.slice(0, far).replace(/[,，\s]+$/, ''); var tail = isQ(seg[seg.length - 1]) && seg.length > 1; var inner = isQ(c) && shut >= 0 && shut < seg.length;
        i += seg.length;
        if (mid.length || (inner && !tail)) { add('unsure', [key].concat(mid.map(function (x) { return x.k; })).join(' … ')); return { v: flat(seg), hold: true }; }
        add(inner && /\\["“”„＂]$/.test(seg) && shut < 0 ? 'backslash' : inner ? 'innerQuote' : isQ(c) && /\\["“”„＂]$/.test(seg) ? 'backslash' : isQ(c) || tail ? 'quote' : 'noQuote', key);
        return { v: quoted(flat(seg)) };
      }
      for (n = 0; n < s.length && !/[,，)）\n]/.test(s[n]); n++) {
        var g = /^([A-Za-z_]\w*)[^\S\n]*=/.exec(s.slice(n)); if (g && known(g[1]) === g[1]) break;
        if (/\s/.test(s[n])) { var h = KEYAT.exec(s.slice(n).replace(/^\s+/, '')); if (h && /[=＝]/.test(h[2])) break; }
      }
      i += n; return { v: s.slice(0, n).trim() };
    }
    function body() {
      for (;;) {
        var commas = 0; var nl = false; var c;
        while (i < text.length) {
          c = text[i];
          if (c === '\n') { nl = true; i++; } else if (/[\s\u200b\ufeff]/.test(c)) i++;
          else if (c === ',' || c === '，') { if (c === '，') add('fancy'); commas++; i++; }
          else if (nl && /^(;|#|\/\/)/.test(rest())) { add('comment'); var e = text.indexOf('\n', i); i = e < 0 ? text.length : e; } else break;
        }
        var got = comma; comma = false; var prev = list[list.length - 1];
        if (commas > 1 || (commas && !prev && !lead)) add('manyComma', prev ? prev.k : '');
        if (i >= text.length || (nl && text[i] === '[')) { add('noClose'); if (nl && text[i] === '[') i = text.lastIndexOf('\n', i); return; }
        c = text[i];
        if (c === ')' || c === '）') {
          if (c === '）') add('fancy');
          if (nl) broken = true;
          if (commas === 1 && prev) add('manyComma', prev.k);
          i++;
          var a = /^([)）]*)([\s\S]*)$/.exec(rest()); var more = /^[^\S\n]*[,，]?[^\S\n]*([A-Za-z_]\w*)\s*[=＝]/.exec(a[2]);
          if (more && (known(more[1]) || LIKE.test(more[1]))) { add('extraClose', prev ? prev.k : ''); i += a[1].length; continue; }
          if (/^[^\n]*[A-Za-z_]\w*\s*[=＝]/.test(a[2]) && !/^\s*(;|#|\/\/)/.test(a[2])) add('after', prev ? prev.k : '');
          if (a[1]) { add('extraClose', prev ? prev.k : ''); i += a[1].length; }
          return;
        }
        if (nl) broken = true;
        var k = KEYAT.exec(rest()); if (k && /[:：]/.test(k[2]) && !known(k[1])) k = null;
        if (k) {
          if (!commas && !got) add('missComma', k[1]);
          if (k[2] !== '=') add(k[2] === '＝' ? 'fancy' : 'equals', k[1]);
          i += k[0].length; var t = typeOf(k[1]) && known(k[1]) ? typeOf(k[1]) : secret(k[1]) && !/^b[A-Z]/.test(k[1]) ? 'S' : '';
          var x = value(k[1], t); x.k = k[1]; x.t = t; x.end = i; list.push(x); continue;
        }
        // A piece without a name. It belongs to the value before it, which is then left as written.
        var j = /^("[^"\n]*"|[^,，)）\n"])+/.exec(rest()); var piece = j ? j[0] : text[i]; i += piece.length; piece = piece.trim();
        if (!prev) { add('junk'); lead += piece + ','; }
        else if (prev.t === 'N' && commas === 1 && /^-?\d+$/.test(prev.v) && /^\d+$/.test(piece)) { prev.v += '.' + piece; add('decimal', prev.k); }
        else if (prev.t === 'L' && prev.v && !/\)$/.test(prev.v) && commas === 1) prev.v += ',' + piece;
        else { prev.v += flat(text.slice(prev.end, i)); prev.hold = true; add('junk', prev.k); }
        prev && (prev.end = i);
      }
    }
    body();
    // A second OptionSettings line.
    var tail = text.slice(i); var two = /^\s*OptionSettings\s*=?\s*\(?/im.exec(tail);
    if (two) { add('twoLines'); var keep = tail.slice(0, two.index); i += two.index + two[0].length; comma = true; body(); tail = keep + text.slice(i); }
    if (broken) add('lineBreak');

    list.forEach(function (x, n) {
      if (x.hold) return;
      if (x.t === 'S' && !secret(x.k) && !/^("|[\w.:\/-]*$)/.test(x.v)) { add('noQuote', x.k); x.v = wrap(x.v); }
      if (x.t === 'L' && x.v && !/^\(/.test(x.v)) { add('list', x.k); x.v = '(' + x.v + ')'; }
      if (x.ends) { // a password that would not stay letter for letter: the page asks
        x.ends = x.ends.filter(function (o) { return o.v !== x.v && /^"(?:[^"\\]|\\[\s\S])*"/.test(o.v); });
        if (!x.ends.length) { delete x.ends; return; }
        x.next = list[n + 1] ? list[n + 1].k : ''; x.ends.forEach(function (o) { if (!o.to) o.to = x.next; }); add('askValue', x.k);
      }
    });
    // The same setting twice: one is enough when the values are equal. Otherwise both stay until the person picks one.
    var seen = {}; list.forEach(function (x) { var id = x.k.toLowerCase(); (seen[id] = seen[id] || []).push(x); });
    Object.keys(seen).forEach(function (id) {
      var g = seen[id]; if (g.length < 2) return;
      if (g.every(function (x) { return x.v === g[0].v; })) { add('dup', g[0].k); g.slice(1).forEach(function (x) { x.drop = true; }); return; }
      add('askDup', g[0].k); g.forEach(function (x, n) { x.dup = id; x.at = n; x.of = g.length; });
    });
    list = list.filter(function (x) { return !x.drop; });
    list.forEach(function (x) {
      x.id = x.dup ? x.k + '#' + x.at : x.k;
      if (known(x.k)) return;
      var n = near(x.k);
      if (!x.t && odd(x.v)) add('odd', x.k);
      if (!n || n.toLowerCase() in seen) add('unknown', x.k);
      else { add('askName', x.k + ' → ' + n); x.name = n; seen[n.toLowerCase()] = 1; }
    });
    look(list).forEach(function (p) { add(p[0], p[1]); });
    var out = { issues: order.map(function (id) { return { id: id, keys: issues[id].filter(Boolean) }; }), list: list, head: head, lead: lead, tail: tail.replace(/^[^\S\n]+/, ''), source: String(source) };
    out.mend = out.issues.some(function (x) { return FIX.indexOf(x.id) >= 0; });
    return out;
  }
  // Quote marks or brackets without a partner.
  function odd(v) {
    var d = 0; var q = false; var curl = 0;
    for (var n = 0; n < v.length; n++) { var c = v[n]; if (c === '\\') { n++; continue; } if (c === '"') q = !q; else if (q) continue; else if ('“”„'.indexOf(c) >= 0) curl++; else if (c === '(' || c === '（') d++; else if ((c === ')' || c === '）') && --d < 0) return true; }
    return q || d !== 0 || curl % 2 === 1;
  }
  // Values: the docs' limits and choices, and values that cannot be read as their kind.
  function look(list) {
    var out = []; var val = {};
    list.forEach(function (x) {
      var k = known(x.k) || x.k; val[k] = x.v; if (!x.v || x.hold) return;
      if (x.t === 'N') {
        if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(x.v)) out.push(['badNumber', x.k]);
        else if (RANGE[k] && ((RANGE[k][0] !== null && +x.v < RANGE[k][0]) || +x.v > RANGE[k][1])) out.push(['range', x.k + ': ' + (RANGE[k][0] === null ? '≤ ' + RANGE[k][1] : RANGE[k][0] + '–' + RANGE[k][1])]);
      } else if (x.t === 'B' && !/^(true|false|yes|no|on|off|1|0)$/i.test(x.v)) out.push(['badBool', x.k]);
      else if (ENUM[k] && !ENUM[k].some(function (e) { return e.toLowerCase() === x.v.toLowerCase(); })) out.push(['badEnum', x.k + ': ' + ENUM[k].join(', ')]);
      if (k === 'AllowConnectPlatform') out.push(['gone', x.k]);
    });
    var on = function (k) { return /^(true|yes|on|1)$/i.test(val[k] || ''); };
    if (on('bIsPvP')) ['bEnablePlayerToPlayerDamage', 'bEnableDefenseOtherGuildPlayer'].forEach(function (k) { if (!on(k)) out.push(['pvp', k]); });
    return out;
  }
  // FIX: corrected in the mended file. ASK: changed only when the person presses a button. The rest is only pointed out.
  var FIX = 'badHeader noHeader noOption noOpen noClose extraClose lineBreak1 lineBreak missComma manyComma fancy equals quote innerQuote backslash noQuote list decimal comment dup twoLines'.split(' ');
  var ASK = ['askName', 'askValue', 'askDup'];
  var OFFICIAL = 'range badEnum pvp gone sample'.split(' ');
  var NOTE = 'unknown sample gone encoding'.split(' ');

  // The file to use. A file without faults comes back exactly as it was unless something was changed.
  // did: { edits: values changed by the person, names: names the person agreed to change, keep: which one of a repeated setting stays }, by the id of the setting
  var stays = function (did) { return function (x) { return !x.dup || !did.keep || !(x.dup in did.keep) || did.keep[x.dup] === x.at; }; };
  var any = function (o) { return !!o && Object.keys(o).length > 0; };
  function join(r, did, show) { return HEADER + '\nOptionSettings=(' + r.list.filter(stays(did)).map(function (x) { return (did.names && did.names[x.id] || x.k) + '=' + show(x, did.edits && x.id in did.edits ? did.edits[x.id] : x.v); }).join(',') + ')'; }
  function write(r, did) {
    did = did || {}; if (!r.mend && !any(did.edits) && !any(did.names) && !any(did.keep)) return r.source;
    return r.head + join(r, did, function (x, v) { return v; }).replace('=(', function () { return '=(' + r.lead; }) + r.tail;
  }
  // The same file for the screen and for asking others: no passwords, no address, no text outside the settings.
  function masked(r, did) {
    var hide = function (s) { return s.split('\n').map(function (l) { var t = l.trim(); return !t ? '' : /^\[[^\]]*\]$/.test(t) ? t : /^[;#]/.test(t) ? '; …' : '…'; }).join('\n'); };
    return hide(r.head) + join(r, did || {}, function (x, v) { return secret(x.k) && plain(v) ? '"••••••"' : v; }) + hide(r.tail);
  }
  // Is the finished file read back as the same settings, without faults?
  function sound(r, did) {
    did = did || {}; var again = read(write(r, did)); if (!again || again.mend) return false;
    var flat = function (a) { return a.map(function (x) { return x.k + '=' + x.v; }).join('\n'); }; var want = join(r, did, function (x, v) { return v; });
    return flat(read(want).list) === flat(again.list) && again.list.length >= r.list.filter(stays(did)).length;
  }
  var core = { read: read, write: write, masked: masked, sound: sound, plain: plain, quote: esc, secret: secret, typeOf: typeOf, FIX: FIX, ASK: ASK, OFFICIAL: OFFICIAL, NOTE: NOTE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  // ---- the page ----------------------------------------------------------------------------------------------
  var TEXT = {
    ko: {"chip": "내 파일 검사", "link": "이미 쓰는 파일이 적용되지 않나요? 내 설정 파일 검사하기", "kicker": "파일 검사", "title": "설정 파일이 적용되지 않을 때", "lead": "지금 쓰는 PalWorldSettings.ini를 붙여 넣으면 읽히지 않을 만한 곳을 찾아 고친 파일을 만들어요. 값은 그대로 두고, 직접 바꾼 항목만 달라져요. 비밀번호와 항목 이름은 물어본 뒤에만 바꿔요.", "privacy": "파일은 이 브라우저 안에서만 읽어요. 어디에도 보내거나 저장하지 않고, 비밀번호와 서버 주소는 화면에 가려서 보여 줘요.", "box": "여기에 파일 내용을 붙여 넣으세요", "run": "검사하기", "file": "파일 고르기", "first": "먼저 파일 내용을 붙여 넣으세요.", "none": "팰월드 설정을 찾지 못했어요. OptionSettings로 시작하는 줄까지 모두 복사했는지 확인하세요.", "big": "설정 파일치고 너무 커요. PalWorldSettings.ini가 맞는지 확인하세요.", "headFix": "고칠 곳 {n}가지를 찾았어요", "headLook": "모양은 괜찮고, 확인할 값이 {n}가지 있어요", "headOk": "파일 모양에서는 문제를 찾지 못했어요", "count": "항목 {n}개를 읽었어요.", "headAsk": "물어볼 곳을 포함해 확인할 곳이 {n}가지 있어요", "askT": "답이 필요한 곳", "yesName": "이 이름으로 바꾸기", "left": "아직 고르지 않은 질문 {n}개는 적힌 그대로 둬요.", "earlier": "앞의 것", "later": "뒤의 것", "nth": "{n}번째 것", "endAt": "{k} 앞까지", "endLast": "맨 끝까지", "asIs": "적힌 그대로 둬요", "badNum": "숫자만 넣을 수 있어요. 고칠 때까지 파일에는 원래 값({v})이 들어가요.", "badVal": "여기서는 쓸 수 없는 글자가 있어요. 고칠 때까지 파일에는 원래 값({v})이 들어가요.", "recheck": "고친 파일을 다시 읽어 보니 아직 잘못 읽힐 수 있는 곳이 있어요. 원본에서 따옴표와 괄호를 확인하세요.", "goResult": "결과 파일로 가기", "apply": "서버를 끄고, 원래 파일을 따로 복사해 두고, 내용을 모두 바꾼 뒤 다시 켜세요.", "leave": "바꾼 내용이 사라져요. 다른 파일을 검사할까요?", "fixT": "고친 파일에서 바로잡는 곳", "lookT": "직접 확인할 값", "noteT": "참고", "official": "공식 문서", "maybe": "그럴 수 있음", "legend": "\"공식 문서\"는 팰월드 서버 문서 1.1.0에 적힌 내용이고, \"그럴 수 있음\"은 위키와 서버 업체 설명, 파일 형식을 보고 판단한 내용이에요.", "valuesT": "값 바꾸기", "valuesLead": "필요한 항목만 바꾸세요. 자주 바꾸는 항목이 먼저 나와요.", "find": "항목 이름으로 찾기", "noRow": "파일에 그런 항목이 없어요.", "moreRow": "{n}개가 더 있어요. 이름을 더 입력해 보세요.", "hidden": "가려 둔 값이에요. 파일에는 원래 값이 그대로 들어가요.", "empty": "비어 있음", "resultT": "결과 파일", "changed": "값 {n}개를 바꿨어요.", "same": "고칠 곳이 없어서 지금 파일을 그대로 쓰면 돼요.", "view": "비밀번호를 가린 미리보기", "copyReal": "고친 파일 복사", "save": "파일로 저장", "warnReal": "복사하거나 저장한 파일에는 비밀번호가 그대로 들어 있어요. 다른 사람에게 보내지 마세요.", "ask": "질문용으로 복사 (비밀번호 가림)", "again": "다른 파일 검사하기", "copiedReal": "고친 파일을 복사했어요. 비밀번호가 들어 있어요.", "copiedSafe": "비밀번호와 주소를 가린 내용을 복사했어요.", "saved": "PalWorldSettings.ini로 저장했어요.", "causeT": "파일은 맞는데 게임에서 그대로라면", "causes": [["공식 문서", "맨 위 폴더의 DefaultPalWorldSettings.ini를 고쳤다면 적용되지 않아요. Pal/Saved/Config 안의 WindowsServer 또는 LinuxServer 폴더에 있는 PalWorldSettings.ini를 고치세요."], ["그럴 수 있음", "서버가 켜진 동안 고쳤다면 끌 때 옛 값으로 덮일 수 있어요. 서버를 끄고, 고친 다음 다시 켜세요."], ["그럴 수 있음", "월드 저장 폴더에 WorldOption.sav가 있으면 그 값이 먼저 쓰일 수 있어요. 싱글이나 초대 코드로 하던 월드를 옮겼을 때 생겨요. 월드를 백업하고 이 파일의 이름을 바꿔서 확인하세요."], ["그럴 수 있음", "서버 대여 업체나 도커로 운영한다면 관리 화면의 값이 시작할 때마다 파일을 덮을 수 있어요. 관리 화면에서 바꾸세요."]], "issue": {"badHeader": ["첫 줄이 달라요", "첫 줄은 [/Script/Pal.PalGameWorldSettings]와 똑같아야 해요."], "noHeader": ["첫 줄이 없어요", "OptionSettings 위에 [/Script/Pal.PalGameWorldSettings] 줄을 넣어요. 일부만 복사했다면 원본에는 있는지 보세요."], "noOption": ["OptionSettings=가 없어요", "설정은 OptionSettings=( … ) 안에 있어야 해요."], "noOpen": ["여는 괄호가 없어요", "OptionSettings= 바로 뒤에 ( 를 넣어요."], "noClose": ["닫는 괄호가 없어요", "맨 끝에 ) 를 넣어요. 뒷부분이 잘린 채 복사됐을 수도 있으니 항목 수를 확인하세요."], "extraClose": ["닫는 괄호가 더 있어요", "이 항목 뒤에 있는 남는 ) 를 빼요. 괄호 뒤의 설정은 읽히지 않을 수 있어요."], "lineBreak1": ["첫 줄과 설정이 한 줄에 붙어 있어요", "[/Script/…] 다음에 줄을 바꿔요."], "lineBreak": ["설정이 여러 줄로 나뉘어 있어요", "OptionSettings는 처음부터 끝까지 한 줄이어야 읽혀요. 한 줄로 이어 붙여요."], "missComma": ["쉼표가 빠졌어요", "이 항목 앞에 쉼표를 넣어요."], "manyComma": ["남는 쉼표가 있어요", "이 항목 근처의 남는 쉼표를 빼요."], "fancy": ["모양이 다른 따옴표나 기호가 있어요", "메신저나 문서 프로그램을 거치면 \" ( ) , = 가 비슷한 다른 글자로 바뀌기도 해요. 원래 기호로 돌려놔요."], "equals": ["= 대신 : 를 썼어요", "항목 이름과 값 사이는 = 로 바꿔요."], "quote": ["따옴표 한쪽이 없어요", "값의 앞뒤를 큰따옴표로 감싸요. 어디까지가 값인지 짐작한 것이니 확인하세요."], "innerQuote": ["값 안에 따옴표가 있어요", "값이 중간에서 끊기지 않도록 안쪽 따옴표를 \\\" 로 바꿔요."], "backslash": ["값이 \\ 로 끝나요", "닫는 따옴표가 글자로 읽힐 수 있어서 \\\\ 로 바꿔요."], "noQuote": ["글자 값에 따옴표가 없어요", "빈칸이나 기호가 있는 값은 큰따옴표로 감싸요."], "list": ["목록의 괄호가 맞지 않아요", "여러 개를 적는 항목은 (Steam,Xbox)처럼 괄호로 감싸요."], "decimal": ["소수점 자리에 쉼표가 있어요", "1,5를 1.5로 바꿔요."], "comment": ["설정 사이에 설명 줄이 있어요", "설정 사이에 있는 ; 나 # 줄을 빼요."], "junk": ["이름 없는 글자가 있어요", "이 항목 뒤에 어떤 설정인지 알 수 없는 글자가 있어요. 그대로 뒀으니 원본에서 확인하세요."], "unsure": ["값이 어디서 끝나는지 확실하지 않아요", "따옴표가 빠진 것 같은데 바로 뒤에 모르는 항목이 있어서 그대로 뒀어요. 원본에서 값이 끝나는 곳에 큰따옴표를 넣으세요."], "after": ["닫는 괄호 뒤에 글자가 더 있어요", "이 항목 뒤에서 설정이 끝난 것으로 읽혀요. 뒤에 남은 설정은 적용되지 않을 수 있으니 괄호 위치를 확인하세요."], "dup": ["같은 항목이 두 번 있어요", "값이 같아서 하나만 남겨요."], "askDup": ["어느 값을 남길까요?", "같은 항목이 여러 번 있고 값이 달라요. 게임이 어느 값을 쓰는지 확실하지 않으니 남길 것을 고르세요. 고르지 않으면 모두 그대로 둬요."], "askName": ["이 이름이 맞나요?", "게임이 아는 이름과 조금 달라요. 잘못 적은 이름이면 바꾸고, 새 버전이나 모드의 항목이면 그대로 두세요. 게임에서는 Decreace처럼 어색한 철자가 맞는 이름이에요."], "askValue": ["비밀번호가 어디까지인가요?", "따옴표나 쉼표 때문에 이 값이 어디서 끝나는지 확실하지 않아요. 맞는 곳을 누르면 거기까지를 큰따옴표로 감싸요. 누르지 않으면 적힌 그대로 둬요. 모르겠으면 원본 파일에서 비밀번호 뒤에 오는 이름을 보세요."], "odd": ["이 항목의 값을 확인하세요", "따옴표나 괄호의 짝이 맞지 않아요. 이 도구가 모르는 항목이라 그대로 뒀으니 원본에서 확인하세요."], "twoLines": ["OptionSettings가 두 번 있어요", "하나로 합쳐요. 겹치는 항목의 값이 다르면 어느 것을 남길지 물어봐요."], "badNumber": ["숫자가 아닌 값이에요", "숫자만 넣어야 하는 항목이에요."], "badBool": ["True나 False가 아니에요", "켜고 끄는 항목은 True 또는 False로 적어요."], "badEnum": ["문서에 없는 선택지예요", "문서에는 아래 값만 적혀 있어요."], "range": ["문서에 적힌 범위를 벗어났어요", "아래 범위 안의 값으로 바꾸세요."], "pvp": ["PvP에 필요한 항목이 꺼져 있어요", "bIsPvP를 켰다면 이 항목도 True여야 해요."], "gone": ["지금은 쓰지 않는 항목이에요", "1.1.0 문서는 대신 CrossplayPlatforms를 쓰라고 안내해요."], "sample": ["기본값 견본 파일의 안내문이 들어 있어요", "이 내용이 DefaultPalWorldSettings.ini에 있다면 고쳐도 적용되지 않아요. PalWorldSettings.ini에 넣으세요."], "unknown": ["이 도구가 모르는 항목이에요", "새 버전이나 모드의 항목일 수 있어서 그대로 뒀어요."], "encoding": ["글자 저장 방식이 UTF-8이 아니에요", "한글 이름이 깨져 보이면 메모장에서 UTF-8로 다시 저장한 뒤 고르세요. 여기서 저장하면 UTF-8이 돼요."]}},
    en: {"chip": "Check my file", "link": "Already have a file that is not being applied? Check my settings file", "kicker": "FILE CHECK", "title": "When your settings file is not applied", "lead": "Paste your current PalWorldSettings.ini to find what may stop it from being read and get a mended file. Your values stay as they are, except the ones you change yourself. Passwords and setting names are changed only after asking you.", "privacy": "The file is read only inside this browser. It is not sent or stored anywhere, and passwords and the server address are hidden on screen.", "box": "Paste the contents of the file here", "run": "Check", "file": "Choose a file", "first": "Paste the contents of the file first.", "none": "No Palworld settings found. Check that you copied everything, including the line that starts with OptionSettings.", "big": "This is too large for a settings file. Check that it is PalWorldSettings.ini.", "headFix": "Things to fix: {n}", "headLook": "The format looks fine. Values to check: {n}", "headOk": "No problem found in the format of the file", "count": "Settings read: {n}.", "headAsk": "Things to check, including questions: {n}", "askT": "Needs your answer", "yesName": "Change to this name", "left": "Questions not answered yet: {n}. These stay as written.", "earlier": "Earlier one", "later": "Later one", "nth": "No. {n}", "endAt": "Up to {k}", "endLast": "Up to the end", "asIs": "Left as written", "badNum": "Numbers only. Until this is corrected, the file keeps the original value ({v}).", "badVal": "This has characters that cannot be used here. Until it is corrected, the file keeps the original value ({v}).", "recheck": "Reading the finished file again shows a place that may still be misread. Check the quote marks and brackets in your original file.", "goResult": "Go to your file", "apply": "Stop the server, keep a copy of the original file, replace its whole contents, then start the server again.", "leave": "Your changes will be lost. Check another file?", "fixT": "Corrected in the mended file", "lookT": "Values to check yourself", "noteT": "Good to know", "official": "Official docs", "maybe": "Possible", "legend": "\"Official docs\" means it is written in the Palworld server guide, version 1.1.0. \"Possible\" means it is judged from the wiki, server hosts and the file format.", "valuesT": "Change values", "valuesLead": "Change only what you need. Common settings come first.", "find": "Search by setting name", "noRow": "The file has no such setting.", "moreRow": "{n} more. Type more of the name.", "hidden": "Hidden here. The file keeps the original value.", "empty": "Empty", "resultT": "Your file", "changed": "Values changed: {n}.", "same": "Nothing to fix, so you can keep using your current file.", "view": "Preview with passwords hidden", "copyReal": "Copy mended file", "save": "Save as a file", "warnReal": "The copied or saved file contains your real passwords. Do not send it to anyone.", "ask": "Copy for asking others (passwords hidden)", "again": "Check another file", "copiedReal": "Mended file copied. It contains your passwords.", "copiedSafe": "Copied with passwords and address hidden.", "saved": "Saved as PalWorldSettings.ini.", "causeT": "If the file is fine but the game has not changed", "causes": [["Official docs", "Editing DefaultPalWorldSettings.ini in the top folder has no effect. Edit PalWorldSettings.ini in the WindowsServer or LinuxServer folder inside Pal/Saved/Config."], ["Possible", "If you edited it while the server was running, it may be overwritten with the old values when the server stops. Stop the server, edit, then start it again."], ["Possible", "If the world save folder has WorldOption.sav, its values may be used first. It appears when a single-player or co-op world is moved to a server. Back up the world, then rename this file to check."], ["Possible", "With a rented server or Docker, the control panel or environment values may rewrite the file at every start. Change them there."]], "issue": {"badHeader": ["The first line is different", "It has to be exactly [/Script/Pal.PalGameWorldSettings]."], "noHeader": ["The first line is missing", "[/Script/Pal.PalGameWorldSettings] is added above OptionSettings. If you copied only a part, check whether the original has it."], "noOption": ["OptionSettings= is missing", "The settings have to be inside OptionSettings=( … )."], "noOpen": ["The opening bracket is missing", "( is added right after OptionSettings=."], "noClose": ["The closing bracket is missing", ") is added at the end. The end may have been cut off when copying, so check the number of settings."], "extraClose": ["There is an extra closing bracket", "The spare ) after this setting is removed. Settings behind it may not be read."], "lineBreak1": ["The first line and the settings are on one line", "A line break is added after [/Script/…]."], "lineBreak": ["The settings are split over several lines", "OptionSettings has to be one line from start to end to be read. The lines are joined."], "missComma": ["A comma is missing", "A comma is added before this setting."], "manyComma": ["There is a spare comma", "The spare comma near this setting is removed."], "fancy": ["Some quotes or symbols are look-alikes", "Chat apps and word processors may replace \" ( ) , = with similar characters. The original ones are put back."], "equals": [": is used instead of =", "The sign between a name and its value is changed to =."], "quote": ["A quote mark is missing", "The value is put in double quotes. Where it ends is a guess, so check it."], "innerQuote": ["There is a quote mark inside a value", "The inner mark becomes \\\" so that the value is not cut there."], "backslash": ["A value ends with \\", "It may turn the closing quote into a letter, so it becomes \\\\."], "noQuote": ["A text value has no quotes", "Values with spaces or symbols are put in double quotes."], "list": ["The brackets of a list do not match", "Settings that take several items are written in brackets, as in (Steam,Xbox)."], "decimal": ["A comma is used as the decimal point", "1,5 becomes 1.5."], "comment": ["There are comment lines between settings", "Lines starting with ; or # between settings are removed."], "junk": ["There is text without a name", "Text after this setting belongs to no known setting. It is left as it is, so check it in your original file."], "unsure": ["It is not clear where a value ends", "A quote mark seems to be missing, but an unknown setting follows, so this is left as it is. Add a double quote where the value ends in your original file."], "after": ["There is more text after the closing bracket", "The settings seem to end after this one. What follows may not be applied, so check where the bracket is."], "dup": ["A setting appears twice", "The values are the same, so only one is kept."], "askDup": ["Which value should stay?", "A setting appears more than once with different values. It is not certain which one the game uses, so choose the one to keep. If you do not choose, all of them stay."], "askName": ["Is this name right?", "It differs slightly from a name the game knows. Change it if it is a typing mistake, and leave it if it is from a newer version or a mod. Odd spellings such as Decreace are correct in the game."], "askValue": ["Where does this password end?", "Quote marks or commas make the end of this value unclear. Press the right place to put everything up to there in double quotes. Otherwise it stays as written. If you are not sure, look in your original file for the name that comes after the password."], "odd": ["Check the value of this setting", "A quote mark or bracket has no partner. This tool does not know the setting, so it is left as it is. Check it in your original file."], "twoLines": ["OptionSettings appears twice", "They are joined. If a repeated setting has different values, you are asked which one to keep."], "badNumber": ["The value is not a number", "These settings take numbers only."], "badBool": ["The value is not True or False", "Write True or False for settings that are on or off."], "badEnum": ["The value is not in the docs", "The docs list only the values below."], "range": ["Outside the range in the docs", "Use a value in the range below."], "pvp": ["A setting PvP needs is off", "With bIsPvP on, these have to be True as well."], "gone": ["This setting is no longer used", "The 1.1.0 docs say to use CrossplayPlatforms instead."], "sample": ["This has the notice from the sample file", "If it is in DefaultPalWorldSettings.ini, editing it has no effect. Put it in PalWorldSettings.ini."], "unknown": ["This tool does not know these settings", "They may be from a newer version or a mod, so they are left as they are."], "encoding": ["The file is not saved as UTF-8", "If names look broken, save it again as UTF-8 in Notepad and choose it again. Files saved here are UTF-8."]}},
    ja: {"chip": "ファイルを確認", "link": "今のファイルが反映されませんか？設定ファイルを確認する", "kicker": "ファイル確認", "title": "設定ファイルが反映されないとき", "lead": "今使っている PalWorldSettings.ini を貼り付けると、読み込まれない原因になりそうな所を見つけて、直したファイルを作ります。値はそのままで、自分で変えた項目だけが変わります。パスワードと項目名は、確認してから変えます。", "privacy": "ファイルはこのブラウザの中だけで読みます。送信も保存もせず、パスワードとサーバーのアドレスは画面で隠します。", "box": "ここにファイルの中身を貼り付けてください", "run": "確認する", "file": "ファイルを選ぶ", "first": "先にファイルの中身を貼り付けてください。", "none": "パルワールドの設定が見つかりません。OptionSettings で始まる行まで全部コピーしたか確認してください。", "big": "設定ファイルにしては大きすぎます。PalWorldSettings.ini か確認してください。", "headFix": "直す所が{n}つ見つかりました", "headLook": "形は問題なく、確認したい値が{n}つあります", "headOk": "ファイルの形に問題は見つかりませんでした", "count": "{n}項目を読みました。", "headAsk": "質問も含めて確認する所が{n}つあります", "askT": "答えが必要な所", "yesName": "この名前に変える", "left": "まだ選んでいない質問{n}つは、書かれたまま残します。", "earlier": "前のもの", "later": "後のもの", "nth": "{n}番目のもの", "endAt": "{k} の前まで", "endLast": "最後まで", "asIs": "書かれたまま残します", "badNum": "数字だけ入れられます。直すまで、ファイルには元の値（{v}）が入ります。", "badVal": "ここでは使えない文字があります。直すまで、ファイルには元の値（{v}）が入ります。", "recheck": "できたファイルを読み直すと、まだ正しく読まれないかもしれない所があります。元のファイルで引用符とかっこを確認してください。", "goResult": "できたファイルへ進む", "apply": "サーバーを止め、元のファイルを別にコピーしておき、中身を全部入れ替えてから起動し直してください。", "leave": "変えた内容が消えます。別のファイルを確認しますか？", "fixT": "直したファイルで修正する所", "lookT": "自分で確認する値", "noteT": "参考", "official": "公式文書", "maybe": "可能性あり", "legend": "「公式文書」はパルワールドのサーバー文書 1.1.0 に書かれている内容、「可能性あり」は Wiki やサーバー会社の説明、ファイル形式から判断した内容です。", "valuesT": "値を変える", "valuesLead": "必要な項目だけ変えてください。よく使う項目を先に表示します。", "find": "項目名で探す", "noRow": "ファイルにその項目はありません。", "moreRow": "あと{n}件あります。名前をもう少し入力してください。", "hidden": "隠しています。ファイルには元の値がそのまま入ります。", "empty": "空欄", "resultT": "できたファイル", "changed": "値を{n}つ変えました。", "same": "直す所がないので、今のファイルをそのまま使えます。", "view": "パスワードを隠したプレビュー", "copyReal": "直したファイルをコピー", "save": "ファイルに保存", "warnReal": "コピーや保存をしたファイルには本当のパスワードが入っています。他の人に送らないでください。", "ask": "質問用にコピー（パスワードなし）", "again": "別のファイルを確認", "copiedReal": "直したファイルをコピーしました。パスワードが入っています。", "copiedSafe": "パスワードとアドレスを隠してコピーしました。", "saved": "PalWorldSettings.ini として保存しました。", "causeT": "ファイルは正しいのにゲームが変わらないとき", "causes": [["公式文書", "一番上のフォルダにある DefaultPalWorldSettings.ini を変えても反映されません。Pal/Saved/Config の中の WindowsServer または LinuxServer フォルダにある PalWorldSettings.ini を編集してください。"], ["可能性あり", "サーバーの起動中に編集すると、停止したときに古い値で上書きされることがあります。停止してから編集し、起動し直してください。"], ["可能性あり", "ワールドの保存フォルダに WorldOption.sav があると、その値が先に使われることがあります。シングルや招待コードのワールドを移したときにできます。ワールドをバックアップし、このファイルの名前を変えて確かめてください。"], ["可能性あり", "レンタルサーバーや Docker では、管理画面の値が起動のたびにファイルを上書きすることがあります。管理画面で変えてください。"]], "issue": {"badHeader": ["最初の行が違います", "最初の行は [/Script/Pal.PalGameWorldSettings] とまったく同じにします。"], "noHeader": ["最初の行がありません", "OptionSettings の上に [/Script/Pal.PalGameWorldSettings] を入れます。一部だけコピーした場合は、元のファイルにあるか見てください。"], "noOption": ["OptionSettings= がありません", "設定は OptionSettings=( … ) の中に書きます。"], "noOpen": ["開くかっこがありません", "OptionSettings= のすぐ後に ( を入れます。"], "noClose": ["閉じるかっこがありません", "最後に ) を入れます。後ろが切れてコピーされた可能性もあるので、項目の数を確認してください。"], "extraClose": ["閉じるかっこが多いです", "この項目の後の余分な ) を取ります。その後ろの設定は読まれないことがあります。"], "lineBreak1": ["最初の行と設定が同じ行にあります", "[/Script/…] の後で改行します。"], "lineBreak": ["設定が何行にも分かれています", "OptionSettings は最初から最後まで1行でないと読まれません。1行につなげます。"], "missComma": ["カンマが抜けています", "この項目の前にカンマを入れます。"], "manyComma": ["余分なカンマがあります", "この項目の近くの余分なカンマを取ります。"], "fancy": ["形の違う引用符や記号があります", "チャットや文書アプリを通すと \" ( ) , = が似た別の文字に変わることがあります。元の記号に戻します。"], "equals": ["= の代わりに : が使われています", "項目名と値の間を = に変えます。"], "quote": ["引用符が片方ありません", "値の前後を \" で囲みます。値の終わりは推測なので確認してください。"], "innerQuote": ["値の中に引用符があります", "値が途中で切れないよう、中の引用符を \\\" にします。"], "backslash": ["値が \\ で終わっています", "閉じる引用符が文字として読まれることがあるので \\\\ にします。"], "noQuote": ["文字の値に引用符がありません", "空白や記号を含む値は \" で囲みます。"], "list": ["一覧のかっこが合っていません", "複数書く項目は (Steam,Xbox) のようにかっこで囲みます。"], "decimal": ["小数点がカンマになっています", "1,5 を 1.5 にします。"], "comment": ["設定の間に説明の行があります", "設定の間にある ; や # の行を取ります。"], "junk": ["名前のない文字があります", "この項目の後に、どの設定か分からない文字があります。そのまま残したので、元のファイルで確認してください。"], "unsure": ["値の終わりがはっきりしません", "引用符が抜けているようですが、すぐ後に知らない項目があるのでそのまま残しました。元のファイルで値の終わりに \" を入れてください。"], "after": ["閉じるかっこの後に文字があります", "この項目の後で設定が終わったと読まれます。後ろの設定は反映されないことがあるので、かっこの位置を確認してください。"], "dup": ["同じ項目が2回あります", "値が同じなので1つだけ残します。"], "askDup": ["どの値を残しますか？", "同じ項目が何回もあり、値が違います。ゲームがどれを使うかはっきりしないので、残すほうを選んでください。選ばなければ全部そのまま残します。"], "askName": ["この名前で合っていますか？", "ゲームが知っている名前と少し違います。書き間違いなら変え、新しいバージョンや MOD の項目ならそのままにしてください。Decreace のような変わったつづりも、ゲームでは正しい名前です。"], "askValue": ["パスワードはどこまでですか？", "引用符やカンマのせいで、この値の終わりがはっきりしません。正しい所を押すと、そこまでを \" で囲みます。押さなければ書かれたまま残します。分からないときは、元のファイルでパスワードの後に来る名前を見てください。"], "odd": ["この項目の値を確認してください", "引用符かかっこの組が合っていません。このツールが知らない項目なのでそのまま残しました。元のファイルで確認してください。"], "twoLines": ["OptionSettings が2回あります", "1つにまとめます。重なる項目の値が違うときは、どれを残すか確認します。"], "badNumber": ["数字ではない値です", "数字だけを入れる項目です。"], "badBool": ["True か False ではありません", "オンとオフの項目は True か False で書きます。"], "badEnum": ["文書にない選択肢です", "文書にあるのは次の値だけです。"], "range": ["文書の範囲を外れています", "次の範囲の値にしてください。"], "pvp": ["PvP に必要な項目がオフです", "bIsPvP をオンにした場合、この項目も True にします。"], "gone": ["今は使われない項目です", "1.1.0 の文書は代わりに CrossplayPlatforms を使うよう案内しています。"], "sample": ["見本ファイルの案内文が入っています", "DefaultPalWorldSettings.ini の中身なら、変えても反映されません。PalWorldSettings.ini に入れてください。"], "unknown": ["このツールが知らない項目です", "新しいバージョンや MOD の項目かもしれないので、そのまま残しました。"], "encoding": ["文字コードが UTF-8 ではありません", "名前が文字化けする場合は、メモ帳で UTF-8 で保存し直してから選んでください。ここで保存すると UTF-8 になります。"]}},
    zh: {"chip": "检查我的文件", "link": "现有的文件没有生效？检查我的配置文件", "kicker": "文件检查", "title": "配置文件不生效时", "lead": "粘贴正在使用的 PalWorldSettings.ini，找出可能导致读不到的地方，并生成改好的文件。数值保持不变，只有你自己改的项目会变。密码和项目名称会先问你再改。", "privacy": "文件只在这个浏览器里读取，不会发送或保存，密码和服务器地址在屏幕上会被遮住。", "box": "把文件内容粘贴到这里", "run": "检查", "file": "选择文件", "first": "请先粘贴文件内容。", "none": "没有找到幻兽帕鲁的设置。请确认已全部复制，包括以 OptionSettings 开头的那一行。", "big": "对配置文件来说太大了，请确认是不是 PalWorldSettings.ini。", "headFix": "找到 {n} 处需要修改", "headLook": "格式没问题，有 {n} 个值需要确认", "headOk": "文件格式没有发现问题", "count": "读取了 {n} 个项目。", "headAsk": "包括提问在内，有 {n} 处需要确认", "askT": "需要你回答的地方", "yesName": "改成这个名称", "left": "还有 {n} 个问题没有选择，会保持原样。", "earlier": "前面的", "later": "后面的", "nth": "第 {n} 个", "endAt": "到 {k} 之前", "endLast": "到最后", "asIs": "保持原样", "badNum": "只能填数字。改正之前，文件里会保留原来的值（{v}）。", "badVal": "含有这里不能使用的字符。改正之前，文件里会保留原来的值（{v}）。", "recheck": "重新读取生成的文件后，仍有可能读错的地方。请在原文件里确认引号和括号。", "goResult": "前往生成的文件", "apply": "请先关闭服务器，把原文件另外复制一份，替换全部内容后再启动。", "leave": "修改的内容会丢失。要检查其他文件吗？", "fixT": "改好的文件中会修正的地方", "lookT": "需要自己确认的值", "noteT": "参考", "official": "官方文档", "maybe": "有可能", "legend": "“官方文档”是幻兽帕鲁服务器文档 1.1.0 写明的内容，“有可能”是根据 Wiki、服务器商说明和文件格式判断的内容。", "valuesT": "修改数值", "valuesLead": "只改需要的项目，常用项目排在前面。", "find": "按项目名称查找", "noRow": "文件里没有这个项目。", "moreRow": "还有 {n} 个，请多输入几个字母。", "hidden": "这里已遮住，文件中会保留原来的值。", "empty": "空", "resultT": "生成的文件", "changed": "修改了 {n} 个值。", "same": "没有需要修改的地方，继续用现在的文件即可。", "view": "遮住密码的预览", "copyReal": "复制改好的文件", "save": "保存为文件", "warnReal": "复制或保存的文件里有真实密码，请不要发给别人。", "ask": "复制用于提问（遮住密码）", "again": "检查其他文件", "copiedReal": "已复制改好的文件，里面有密码。", "copiedSafe": "已复制遮住密码和地址的内容。", "saved": "已保存为 PalWorldSettings.ini。", "causeT": "文件没问题但游戏里没变化时", "causes": [["官方文档", "修改最上层文件夹里的 DefaultPalWorldSettings.ini 不会生效。请修改 Pal/Saved/Config 里 WindowsServer 或 LinuxServer 文件夹中的 PalWorldSettings.ini。"], ["有可能", "如果在服务器运行时修改，关闭时可能被旧数值覆盖。请先关闭服务器，改好后再启动。"], ["有可能", "世界存档文件夹里有 WorldOption.sav 时，可能会优先使用其中的数值。把单人或邀请码联机的世界搬到服务器时会出现。请先备份世界，再给这个文件改名确认。"], ["有可能", "使用租用服务器或 Docker 时，管理面板的数值可能在每次启动时覆盖文件。请在管理面板里修改。"]], "issue": {"badHeader": ["第一行不对", "第一行必须和 [/Script/Pal.PalGameWorldSettings] 完全一样。"], "noHeader": ["缺少第一行", "会在 OptionSettings 上面加上 [/Script/Pal.PalGameWorldSettings]。如果只复制了一部分，请看看原文件里有没有。"], "noOption": ["缺少 OptionSettings=", "设置必须写在 OptionSettings=( … ) 里。"], "noOpen": ["缺少左括号", "会在 OptionSettings= 后面加上 ( 。"], "noClose": ["缺少右括号", "会在最后加上 ) 。也可能是复制时后面被截断，请确认项目数量。"], "extraClose": ["多了右括号", "会去掉这个项目后面多余的 ) 。括号后面的设置可能读不到。"], "lineBreak1": ["第一行和设置写在同一行", "会在 [/Script/…] 后面换行。"], "lineBreak": ["设置被分成了多行", "OptionSettings 从头到尾必须是一行才能读取。会合并成一行。"], "missComma": ["缺少逗号", "会在这个项目前面加上逗号。"], "manyComma": ["有多余的逗号", "会去掉这个项目附近多余的逗号。"], "fancy": ["有样子不同的引号或符号", "经过聊天软件或文档软件后，\" ( ) , = 可能变成相似的其他字符。会改回原来的符号。"], "equals": ["用了 : 而不是 =", "项目名称和值之间会改成 = 。"], "quote": ["缺少一边的引号", "会给值加上双引号。值到哪里结束是推测的，请确认。"], "innerQuote": ["值里面有引号", "为了不让值在中间断开，里面的引号会改成 \\\" 。"], "backslash": ["值以 \\ 结尾", "后面的引号可能被当成文字，所以会改成 \\\\ 。"], "noQuote": ["文字值没有引号", "含有空格或符号的值会加上双引号。"], "list": ["列表的括号不匹配", "可以写多个的项目要像 (Steam,Xbox) 这样加括号。"], "decimal": ["小数点写成了逗号", "会把 1,5 改成 1.5。"], "comment": ["设置之间有注释行", "会去掉设置之间以 ; 或 # 开头的行。"], "junk": ["有没有名称的内容", "这个项目后面有不知道属于哪个设置的文字。已保持原样，请在原文件里确认。"], "unsure": ["无法确定值在哪里结束", "好像少了引号，但后面紧跟着不认识的项目，所以保持原样。请在原文件里值结束的地方加上双引号。"], "after": ["右括号后面还有内容", "设置会被当成在这个项目后面结束。后面的设置可能不生效，请确认括号的位置。"], "dup": ["同一个项目出现了两次", "值相同，所以只保留一个。"], "askDup": ["要保留哪个值？", "同一个项目出现了多次，而且值不同。无法确定游戏使用哪一个，请选择要保留的。不选就全部保持原样。"], "askName": ["这个名称对吗？", "它和游戏认识的名称略有不同。如果是写错了就改，如果是新版本或模组的项目就保持不变。像 Decreace 这样奇怪的拼写，在游戏里是正确的。"], "askValue": ["密码到哪里结束？", "因为引号或逗号，无法确定这个值在哪里结束。按下正确的位置，就会把到那里为止的内容加上双引号。不按就保持原样。不确定时，请在原文件里看密码后面的名称。"], "odd": ["请确认这个项目的值", "引号或括号没有成对。这个工具不认识该项目，所以保持原样，请在原文件里确认。"], "twoLines": ["OptionSettings 出现了两次", "会合并成一个。重复项目的值不同时，会问你保留哪一个。"], "badNumber": ["值不是数字", "这些项目只能填数字。"], "badBool": ["不是 True 或 False", "开关类项目要写 True 或 False。"], "badEnum": ["文档里没有这个选项", "文档里只有下面这些值。"], "range": ["超出了文档里的范围", "请改成下面范围内的值。"], "pvp": ["PvP 需要的项目没有打开", "打开 bIsPvP 时，这些项目也必须是 True。"], "gone": ["现在已不使用的项目", "1.1.0 文档说明应改用 CrossplayPlatforms。"], "sample": ["里面有示例文件的说明文字", "如果这是 DefaultPalWorldSettings.ini 的内容，修改后不会生效。请放进 PalWorldSettings.ini。"], "unknown": ["这个工具不认识的项目", "可能是新版本或模组的项目，所以保持原样。"], "encoding": ["文件不是用 UTF-8 保存的", "如果名称显示乱码，请在记事本里另存为 UTF-8 后重新选择。在这里保存的文件是 UTF-8。"]}}
  };
  var $ = function (id) { return document.getElementById(id); };
  var state = null; // { r, edits, kind }
  var lang = function () { return document.documentElement.lang; };
  var t = function (k) { return (TEXT[lang()] || TEXT.en)[k]; };
  var put = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  function track(name) { if (typeof window.gtag === 'function') window.gtag('event', name, { content_format: 'palworld_server_console', language: lang() }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(s) { $('icSay').textContent = s; }

  function take(text, kind) {
    var r = read(text);
    $('icText').value = '';
    if (!r) { say(t('none')); return; }
    if (kind && kind.guess) r.issues.push({ id: 'encoding', keys: [] });
    state = { r: r, edits: {}, names: {}, keep: {}, kind: kind || {} };
    say(''); $('icFind').value = '';
    draw(); track('palworld_ini_check');
    $('icHead').focus();
  }
  // Windows and the game save this file in different encodings. An unreadable one is tried with the language of the page.
  function decode(buf) {
    var b = new Uint8Array(buf); var as = function (n, fatal) { return new TextDecoder(n, { fatal: !!fatal }).decode(buf); };
    if (b[0] === 0xFF && b[1] === 0xFE) return { text: as('utf-16le'), wide: true };
    if (b[0] === 0xFE && b[1] === 0xFF) return { text: as('utf-16be'), wide: true };
    try { return { text: as('utf-8', true), bom: b[0] === 0xEF && b[1] === 0xBB }; } catch (e) {}
    return { text: as({ ko: 'euc-kr', ja: 'shift_jis', zh: 'gbk' }[lang()] || 'windows-1252'), guess: true };
  }
  function bytes(text) {
    var k = state.kind; var s = (k.crlf ? text.replace(/\r\n?|\n/g, '\r\n') : text).replace(/^\ufeff/, '');
    if (!k.wide) return new Blob([k.bom ? '\ufeff' + s : s], { type: 'application/octet-stream' });
    var out = new Uint16Array(s.length + 1); out[0] = 0xFEFF; for (var i = 0; i < s.length; i++) out[i + 1] = s.charCodeAt(i);
    return new Blob([out], { type: 'application/octet-stream' });
  }
  function draw() {
    $('icIn').hidden = !!state; $('icOut').hidden = !state;
    [].forEach.call(document.querySelectorAll('[data-ic]'), function (e) { e.textContent = t(e.dataset.ic); });
    [].forEach.call(document.querySelectorAll('[data-ic-label]'), function (e) { e.setAttribute('aria-label', t(e.dataset.icLabel)); if (e.placeholder) e.placeholder = t(e.dataset.icLabel); });
    var ol = $('icCauses'); ol.textContent = ''; t('causes').forEach(function (c) { var li = ol.appendChild(el('li')); li.appendChild(el('span', 'tag', c[0])); li.appendChild(document.createTextNode(' ' + c[1])); });
    if (!state) return;
    var is = state.r.issues; var of = function (f) { return is.filter(f); };
    var fix = of(function (x) { return FIX.indexOf(x.id) >= 0; }); var note = of(function (x) { return NOTE.indexOf(x.id) >= 0; });
    var ask = of(function (x) { return ASK.indexOf(x.id) >= 0; });
    var check = of(function (x) { return fix.indexOf(x) < 0 && ask.indexOf(x) < 0 && note.indexOf(x) < 0; });
    $('icHead').textContent = fix.length ? put(t('headFix'), { n: fix.length }) : ask.length ? put(t('headAsk'), { n: ask.length + check.length }) : check.length ? put(t('headLook'), { n: check.length }) : t('headOk');
    $('icCount').textContent = put(t('count'), { n: state.r.list.length });
    var box = $('icList'); box.textContent = '';
    [['askT', ask], ['fixT', fix], ['lookT', check], ['noteT', note]].forEach(function (g) {
      if (!g[1].length) return;
      box.appendChild(el('h4', '', t(g[0])));
      var ul = box.appendChild(el('ul'));
      g[1].forEach(function (x) {
        var li = ul.appendChild(el('li')); var w = t('issue')[x.id];
        var top = li.appendChild(el('p', 'ic-top')); top.appendChild(el('strong', '', w[0]));
        if (x.id !== 'unknown') top.appendChild(el('span', 'tag', t(OFFICIAL.indexOf(x.id) >= 0 ? 'official' : 'maybe')));
        li.appendChild(el('p', '', w[1]));
        if (ASK.indexOf(x.id) >= 0) { questions(li, x.id); return; }
        if (x.keys.length) { var p = li.appendChild(el('p', 'ic-keys')); x.keys.slice(0, 12).forEach(function (k) { p.appendChild(el('code', '', k)); }); if (x.keys.length > 12) p.appendChild(el('span', '', '+' + (x.keys.length - 12))); }
      });
    });
    rows(); result();
  }
  // A second press within 350 ms is a double click, not a second wish.
  function press(b, f) { var last = 0; b.addEventListener('click', function () { var now = Date.now(); if (now - last < 350) return; last = now; f(); }); }
  var which = function (x) { return x.of > 2 ? put(t('nth'), { n: x.at + 1 }) : t(x.at ? 'later' : 'earlier'); };
  // Nothing here is changed until its button is pressed. A second press puts it back.
  function questions(li, id) {
    var line = function (code, options, store, key) { // options: [text, value]
      var p = li.appendChild(el('p', 'ic-ask')); p.appendChild(el('code', '', code));
      var all = options.map(function (o) { var b = p.appendChild(el('button', 'ghost', o[0])); b.type = 'button'; press(b, function () { if (key in store && store[key] === o[1]) delete store[key]; else store[key] = o[1]; show(); rows(); result(); }); return b; });
      function show() { all.forEach(function (b, n) { b.setAttribute('aria-pressed', String(key in store && store[key] === options[n][1])); }); }
      show();
    };
    var groups = {};
    state.r.list.forEach(function (x) {
      if (id === 'askName' && x.name) line(x.k + ' → ' + x.name, [[t('yesName'), x.name]], state.names, x.id);
      if (id === 'askValue' && x.ends) line([x.k].concat(x.mid || [], x.next || []).join(' … '), x.ends.map(function (o) { return [o.to ? put(t('endAt'), { k: o.to }) : t('endLast'), o.v]; }), state.edits, x.id);
      if (id === 'askDup' && x.dup) (groups[x.dup] = groups[x.dup] || []).push(x);
    });
    Object.keys(groups).forEach(function (g) {
      line(groups[g][0].k, groups[g].map(function (x) { var v = plain(x.v); if (secret(x.k)) v = v ? '••••••' : ''; return [which(x) + ': ' + (v.length > 40 ? v.slice(0, 40) + '…' : v || t('empty')), x.at]; }), state.keep, g);
    });
  }
  function facts() { var f = window.PalServerFacts || { common: [], text: {} }; return f; }
  function rows() {
    if (!state) return;
    var q = $('icFind').value.trim().toLowerCase(); var f = facts(); var ul = $('icRows'); ul.textContent = '';
    var about = function (k) { var a = f.text[known(k) || k]; return a ? a[lang() === 'ko' ? 1 : 0] : ''; };
    var hit = state.r.list.filter(stays(state)).filter(function (x) { return q ? (x.k + ' ' + about(x.k)).toLowerCase().indexOf(q) >= 0 : f.common.indexOf(known(x.k)) >= 0; });
    $('icMore').textContent = !hit.length ? t('noRow') : hit.length > 30 ? put(t('moreRow'), { n: hit.length - 30 }) : '';
    hit.slice(0, 30).forEach(function (x) {
      var li = ul.appendChild(el('li', 'setting')); var lab = li.appendChild(el('span'));
      lab.appendChild(el('strong', '', x.dup && !(x.dup in state.keep) ? x.k + ' (' + which(x) + ')' : x.k)); lab.appendChild(el('small', '', about(x.k)));
      if (secret(x.k)) { li.appendChild(el('span', 'ic-hid', plain(x.v) ? '••••••' : t('empty'))); lab.appendChild(el('small', '', t('hidden'))); return; }
      if (x.hold) { li.appendChild(el('span', '', t('asIs'))); return; }
      var now = x.id in state.edits ? state.edits[x.id] : x.v; var key = known(x.k); var pick = x.t === 'B' ? ['True', 'False'] : ENUM[key]; var c;
      if (pick) {
        c = el('select'); if (!pick.some(function (p) { return p.toLowerCase() === now.toLowerCase(); })) pick = [now].concat(pick);
        pick.forEach(function (p) { var o = c.appendChild(el('option', '', p)); o.value = p; o.selected = p.toLowerCase() === now.toLowerCase(); });
      } else { c = el('input'); c.type = 'text'; c.value = x.t === 'S' ? plain(now) : now; c.autocomplete = 'off'; c.spellcheck = false; if (x.t === 'N') c.inputMode = 'decimal'; }
      c.setAttribute('aria-label', x.k);
      li.appendChild(c); var bad = li.appendChild(el('small', 'warning ic-bad')); bad.setAttribute('role', 'status');
      c.addEventListener('input', function () {
        if (!state) return;
        var v = c.value.trim();
        var ok = x.t === 'N' ? /^-?(\d+\.?\d*|\.\d+)$/.test(v) : x.t === 'L' ? /^(\([^()\n]*\))?$/.test(v) : x.t === 'S' || x.t === 'B' || ENUM[key] ? true : /^[\w.+-]*$/.test(v) || v === x.v;
        c.setAttribute('aria-invalid', String(!ok));
        bad.textContent = ok ? '' : put(t(x.t === 'N' ? 'badNum' : 'badVal'), { v: x.v.length > 40 ? x.v.slice(0, 40) + '…' : x.v || t('empty') });
        if (x.t === 'S') v = c.value === plain(x.v) ? x.v : esc(c.value);
        if (!ok || v === x.v || (x.t === 'B' && v.toLowerCase() === x.v.toLowerCase())) delete state.edits[x.id]; else state.edits[x.id] = v;
        result();
      });
    });
  }
  function result() {
    if (!state) return;
    var on = state.r.list.filter(stays(state));
    var n = on.filter(function (x) { return x.id in state.edits; }).length + on.filter(function (x) { return x.id in state.names; }).length + Object.keys(state.keep).length; var some = n || state.r.mend;
    var left = on.filter(function (x) { return x.dup && !(x.dup in state.keep) && !x.at; }).length + on.filter(function (x) { return x.name && !(x.id in state.names); }).length + on.filter(function (x) { return x.ends && !(x.id in state.edits); }).length;
    $('icChanged').textContent = [n ? put(t('changed'), { n: n }) : '', left ? put(t('left'), { n: left }) : ''].join(' ').trim();
    $('icGet').hidden = !some; $('icSame').hidden = !!some || state.r.issues.some(function (x) { return NOTE.indexOf(x.id) < 0; });
    // Limits are checked again for values changed here, and the finished file is read once more.
    var bad = look(on.map(function (x) { return { k: x.k, t: x.t, hold: x.hold, v: x.id in state.edits ? state.edits[x.id] : x.v }; })).filter(function (p) { return p[0] === 'range' && on.some(function (x) { return x.k === p[1].split(':')[0] && x.id in state.edits; }); });
    $('icWarn').textContent = [bad.length ? t('issue').range[0] + ' ' + bad.map(function (p) { return p[1]; }).join(' · ') : '', some && !core.sound(state.r, state) ? t('recheck') : ''].join(' ').trim();
    $('icView').textContent = masked(state.r, state); hush();
  }
  // The answer to a button stands right under it, in a place that is always kept free: no button moves under a finger.
  function hush() { $('icDone').textContent = ''; $('icDone2').textContent = ''; }
  function done(b, s) { hush(); $(b.id === 'icAsk' ? 'icDone2' : 'icDone').textContent = s; }
  async function copy(b, text, s) {
    try { await navigator.clipboard.writeText(text); } catch (e) { var a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    done(b, s);
  }

  $('icText').addEventListener('paste', function (e) {
    var s = e.clipboardData && e.clipboardData.getData('text'); if (!s) return;
    e.preventDefault(); take(s, { crlf: false });
  });
  // Some phone keyboards paste without a paste event: a sudden long text is taken as pasted, so that it does not stay on the screen.
  var was = 0;
  $('icText').addEventListener('input', function () { var v = this.value; if (v.length - was > 20) { was = 0; take(v); } else was = v.length; });
  press($('icRun'), function () { var v = $('icText').value; if (v.trim()) { was = 0; take(v); } else { say(t('first')); $('icText').focus(); } });
  $('icFile').addEventListener('change', function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    if (f.size > 1048576) { say(t('big')); return; }
    f.arrayBuffer().then(function (b) { var d = decode(b); d.crlf = /\r\n/.test(d.text); take(d.text, d); }, function () { say(t('none')); });
  });
  $('icFind').addEventListener('input', rows);
  press($('icCopy'), function () { copy($('icCopy'), write(state.r, state), t('copiedReal')); track('palworld_ini_copy'); });
  press($('icAsk'), function () { copy($('icAsk'), masked(state.r, state), t('copiedSafe')); track('palworld_ini_copy_masked'); });
  press($('icSave'), function () {
    var a = document.createElement('a'); a.href = URL.createObjectURL(bytes(write(state.r, state))); a.download = 'PalWorldSettings.ini';
    document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000); done($('icSave'), t('saved')); track('palworld_ini_download');
  });
  press($('icAgain'), function () { if ((any(state.edits) || any(state.names) || any(state.keep)) && !window.confirm(t('leave'))) return; state = null; $('icView').textContent = ''; $('icRows').textContent = ''; $('icList').textContent = ''; hush(); say(''); draw(); $('icText').focus(); });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
