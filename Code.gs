/**
 * Atlas 학습 DB — 시트 저장 창구 (Code.gs)
 * 이 파일은 통째로 덮어써서 업데이트한다.
 *
 * 하는 일
 *   GET  ?key=...            → 카드·설정·목표·일정·기록 전체를 JSON으로 내려줌
 *   POST {key, logs, schedule} → 기록은 log 탭에 덧붙이고(같은 log_id는 한 번만),
 *                                일정은 schedule 탭에 lesson_id 기준으로 덮어씀
 *   POST {key, action:'import', lessons, cards} → 같은 ID는 내용만 고치고, 새 ID는 아래에 추가
 * 계산(복습일·숙제)은 하지 않는다. 계산은 사이트(index.html) 한 곳에서만 한다.
 *
 * 처음 한 번: setupKey() 실행 → 실행 로그에 나온 키를 사이트 설정에 입력
 */

const TABS = ['lessons', 'cards', 'settings', 'goals', 'schedule', 'log'];

function setupKey() {
  const key = Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('ATLAS_KEY', key);
  Logger.log('비밀 키: ' + key);
}

function doGet(e) {
  try {
    checkKey_(e.parameter.key);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const out = { ok: true, serverTime: new Date().toISOString() };
    TABS.forEach(function (name) { out[name] = readTab_(ss, name); });
    return json_(out);
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse(e.postData.contents);
    checkKey_(body.key);
    lock.waitLock(20000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (body.action === 'import') {
      const l = upsertById_(ss, 'lessons', 'lesson_id', body.lessons || []);
      const c = upsertById_(ss, 'cards', 'id', body.cards || []);
      return json_({ ok: true, lessons: l, cards: c });
    }
    const added = appendLogs_(ss, body.logs || []);
    const updated = upsertSchedule_(ss, body.schedule || []);
    return json_({ ok: true, added: added, updated: updated, serverTime: new Date().toISOString() });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------- 내부 함수 ---------- */

function checkKey_(key) {
  const saved = PropertiesService.getScriptProperties().getProperty('ATLAS_KEY');
  if (!saved) throw new Error('키가 설정되지 않음. setupKey()를 먼저 실행해.');
  if (key !== saved) throw new Error('키가 틀림');
}

function sheet_(ss, name) {
  const sh = ss.getSheetByName(name);
  if (!sh) throw new Error(name + ' 탭이 없음');
  return sh;
}

function header_(sh) {
  return sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
}

// 표시값 그대로 읽어서 객체 배열로 (숫자·날짜 자동 변환 방지)
function readTab_(ss, name) {
  const sh = sheet_(ss, name);
  const last = sh.getLastRow();
  if (last < 2) return [];
  const head = header_(sh);
  const rows = sh.getRange(2, 1, last - 1, head.length).getDisplayValues();
  return rows
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) {
      const o = {};
      head.forEach(function (h, i) { if (h) o[h] = r[i]; });
      return o;
    });
}

function appendLogs_(ss, logs) {
  if (!logs.length) return 0;
  const sh = sheet_(ss, 'log');
  const head = header_(sh);
  const last = sh.getLastRow();
  const seen = {};
  if (last >= 2) {
    sh.getRange(2, 1, last - 1, 1).getDisplayValues()
      .forEach(function (r) { seen[r[0]] = true; });
  }
  const rows = [];
  logs.forEach(function (l) {
    if (!l.log_id || seen[l.log_id]) return;
    seen[l.log_id] = true;
    rows.push(head.map(function (h) { return l[h] == null ? '' : String(l[h]); }));
  });
  if (rows.length) {
    const range = sh.getRange(last + 1, 1, rows.length, head.length);
    range.setNumberFormat('@');
    range.setValues(rows);
  }
  return rows.length;
}

function upsertSchedule_(ss, items) {
  if (!items.length) return 0;
  const sh = sheet_(ss, 'schedule');
  const head = header_(sh);
  const last = sh.getLastRow();
  const index = {};
  if (last >= 2) {
    sh.getRange(2, 1, last - 1, 1).getDisplayValues()
      .forEach(function (r, i) { if (r[0]) index[r[0]] = i + 2; });
  }
  let next = last + 1;
  items.forEach(function (s) {
    if (!s.lesson_id) return;
    const row = head.map(function (h) { return s[h] == null ? '' : String(s[h]); });
    const at = index[s.lesson_id] || next++;
    const range = sh.getRange(at, 1, 1, head.length);
    range.setNumberFormat('@');
    range.setValues([row]);
    index[s.lesson_id] = at;
  });
  return items.length;
}

// ID 기준으로 덮어쓰기/추가. 시트 전체를 한 번 읽고 한 번에 쓴다
function upsertById_(ss, name, idCol, items) {
  if (!items.length) return { updated: 0, added: 0 };
  const sh = sheet_(ss, name);
  const head = header_(sh);
  const k = head.indexOf(idCol);
  if (k < 0) throw new Error(name + ' 탭에 ' + idCol + ' 열이 없음');
  const last = sh.getLastRow();
  const rows = last >= 2 ? sh.getRange(2, 1, last - 1, head.length).getDisplayValues() : [];
  const at = {};
  rows.forEach(function (r, i) { if (r[k]) at[r[k]] = i; });
  let updated = 0, added = 0;
  items.forEach(function (it) {
    const id = it[idCol]; if (!id) return;
    const row = head.map(function (h) { return it[h] == null ? '' : String(it[h]); });
    if (at[id] != null) { rows[at[id]] = row; updated++; }
    else { at[id] = rows.length; rows.push(row); added++; }
  });
  if (rows.length) {
    const range = sh.getRange(2, 1, rows.length, head.length);
    range.setNumberFormat('@');
    range.setValues(rows);
  }
  return { updated: updated, added: added };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ---------- 점검용 (편집기에서 직접 실행) ---------- */

function testRead() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  TABS.forEach(function (n) { Logger.log(n + ': ' + readTab_(ss, n).length + '줄'); });
}
