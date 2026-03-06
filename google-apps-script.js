// ═══════════════════════════════════════════════════════════
//  Google Apps Script — Operazione Anzio Questionario
//  Deploy this as a Web App in Google Apps Script
// ═══════════════════════════════════════════════════════════
//
//  SETUP INSTRUCTIONS:
//  1. Go to https://script.google.com
//  2. Create a new project: "Operazione Anzio - Questionario"
//  3. Paste this entire code
//  4. Run createSheet() once to create the spreadsheet
//  5. Deploy → New deployment → Web app
//     - Execute as: Me
//     - Who has access: Anyone
//  6. Copy the Web App URL
//  7. Paste it in questionario.html → SHEETS_WEBHOOK_URL constant
//  8. Redeploy after any code changes
//  9. After getting responses, run buildDashboard() to generate charts
//
// ═══════════════════════════════════════════════════════════

const SHEET_NAME = 'Operazione Anzio — Questionario Risposte';
const TOTAL_OPERATIVES = 16; // Medeea excluded (baby)

// Color palette matching the app
const COLORS = {
  gold: '#f59e0b',
  coral: '#f43f5e',
  sea: '#22d3ee',
  sky: '#38bdf8',
  olive: '#a3e635',
  wine: '#a855f7',
  sand: '#fde68a',
  night: '#1c1917',
  warm: '#292524',
  orange: '#fb923c',
  green: '#4ade80',
  pink: '#f472b6',
};

/**
 * Run this function ONCE to create the spreadsheet with headers.
 */
function createSheet() {
  const ss = SpreadsheetApp.create(SHEET_NAME);
  const sheet = ss.getActiveSheet();
  sheet.setName('Risposte');

  const headers = [
    'Timestamp',
    'Persoană',
    'Famiglia',
    'Trezire (wake_time)',
    'Băutură dimineață',
    'Mâncare preferată',
    'Aventură culinară',
    'Restricții alimentare',
    'Băuturi preferate',
    'Nivel alcool (0-5)',
    'Activități preferate',
    'Mers pe jos',
    'Jocuri preferate',
    'Pet peeves',
    'Stil vacanță',
    'Muzică',
    'Must-do în Anzio',
    'Hard NO',
    'Secret'
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground(COLORS.gold);
  headerRange.setFontColor(COLORS.night);
  headerRange.setFontWeight('bold');
  headerRange.setFontFamily('Arial');
  sheet.setFrozenRows(1);

  for (let i = 1; i <= headers.length; i++) {
    sheet.setColumnWidth(i, 160);
  }
  sheet.setColumnWidth(1, 180);

  // SAVE the Sheet ID
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());

  Logger.log('✅ Spreadsheet created: ' + ss.getUrl());
  Logger.log('📋 Sheet ID: ' + ss.getId());
  Logger.log('💾 Sheet ID saved to Script Properties');

  // Build the initial dashboard structure
  buildDashboard_(ss);

  return ss.getUrl();
}

// ═══════════════════════════════════════════════════════════
//  WEB APP HANDLERS
// ═══════════════════════════════════════════════════════════

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    saveResponse(data);

    // Dashboard se actualizează via trigger (every 5 min), nu la submit
    // pentru răspuns instant la user

    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Dossier salvato! 🕵️'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: err.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'ok',
    message: 'Operazione Anzio Questionario API attivo! 🕵️'
  })).setMimeType(ContentService.MimeType.JSON);
}

// ═══════════════════════════════════════════════════════════
//  SAVE RESPONSE
// ═══════════════════════════════════════════════════════════

function saveResponse(data) {
  const sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!sheetId) throw new Error('SHEET_ID not set. Run createSheet() first!');
  const ss = SpreadsheetApp.openById(sheetId);

  const sheet = ss.getSheetByName('Risposte');
  if (!sheet) throw new Error('Sheet "Risposte" not found');

  // Check if person already answered — update instead of duplicate
  const existingData = sheet.getDataRange().getValues();
  let existingRow = -1;
  for (let i = 1; i < existingData.length; i++) {
    if (existingData[i][1] === data.person) {
      existingRow = i + 1;
      break;
    }
  }

  const arrayJoin = (val) => Array.isArray(val) ? val.join(', ') : (val || '');

  const row = [
    data.timestamp || new Date().toISOString(),
    data.person || '',
    data.family || '',
    data.wake_time || '',
    data.morning_drink || '',
    arrayJoin(data.food_pref),
    data.food_adventure || '',
    arrayJoin(data.food_restrict),
    arrayJoin(data.drink_pref),
    data.alcohol_level !== undefined ? data.alcohol_level : '',
    arrayJoin(data.activity_pref),
    data.walking || '',
    arrayJoin(data.games),
    arrayJoin(data.pet_peeves),
    data.vacation_style || '',
    data.music || '',
    data.must_do || '',
    data.hard_no || '',
    data.secret || ''
  ];

  if (existingRow > 0) {
    sheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
  } else {
    sheet.appendRow(row);
  }
}

// ═══════════════════════════════════════════════════════════
//  DASHBOARD BUILDER
//  Run buildDashboard() manually or auto after each response
// ═══════════════════════════════════════════════════════════

/**
 * PUBLIC: Run this to (re)build the dashboard.
 * Can be triggered manually from Apps Script or on a timer.
 */
function buildDashboard() {
  buildDashboard_();
}

function buildDashboard_(ssArg) {
  const ss = ssArg || SpreadsheetApp.openById(
    PropertiesService.getScriptProperties().getProperty('SHEET_ID')
  );

  const risposte = ss.getSheetByName('Risposte');
  if (!risposte) return;

  const data = risposte.getDataRange().getValues();
  if (data.length < 2) return; // No responses yet

  const headers = data[0];
  const responses = data.slice(1);

  // ─── Create or clear sheets ──────────────────────
  const dashSheet = getOrCreateSheet_(ss, '📊 Dashboard');
  const detailSheet = getOrCreateSheet_(ss, '📋 Detalii Răspunsuri');
  const compatSheet = getOrCreateSheet_(ss, '🤝 Compatibilitate');

  // Clear them
  dashSheet.clear();
  detailSheet.clear();
  compatSheet.clear();

  // ─── BUILD MAIN DASHBOARD ────────────────────────
  buildMainDashboard_(dashSheet, responses);

  // ─── BUILD DETAILED BREAKDOWN ────────────────────
  buildDetailedBreakdown_(detailSheet, responses);

  // ─── BUILD COMPATIBILITY MATRIX ──────────────────
  buildCompatibilityMatrix_(compatSheet, responses);

  // ─── REMOVE OLD SUMMARY SHEET ────────────────────
  const oldSummary = ss.getSheetByName('Rezumat');
  if (oldSummary) {
    try { ss.deleteSheet(oldSummary); } catch(e) {}
  }

  Logger.log('📊 Dashboard rebuilt with ' + responses.length + ' responses');
}

// ─── MAIN DASHBOARD ────────────────────────────────

function buildMainDashboard_(sheet, responses) {
  sheet.setTabColor(COLORS.gold);
  let row = 1;

  // ── Title ──
  sheet.getRange(row, 1).setValue('📊 OPERAZIONE ANZIO — DASHBOARD QUESTIONARIO').setFontSize(16).setFontWeight('bold').setFontColor(COLORS.gold);
  sheet.getRange(row, 1, 1, 8).merge().setBackground(COLORS.night);
  row += 2;

  // ── KPI Cards ──
  const totalResponses = responses.length;
  const completionPct = Math.round((totalResponses / TOTAL_OPERATIVES) * 100);
  const families = [...new Set(responses.map(r => r[2]))];
  const avgAlcohol = responses.reduce((s, r) => s + (parseInt(r[9]) || 0), 0) / totalResponses;
  const missingPeople = getMissingPeople_(responses);

  const kpis = [
    ['📬 Răspunsuri', totalResponses + ' / ' + TOTAL_OPERATIVES],
    ['📊 Completare', completionPct + '%'],
    ['👨‍👩‍👧‍👦 Familii', families.length + ' / 5'],
    ['🍷 Alcool mediu', avgAlcohol.toFixed(1) + ' / 5'],
  ];

  kpis.forEach((kpi, i) => {
    const col = (i * 2) + 1;
    sheet.getRange(row, col).setValue(kpi[0]).setFontWeight('bold').setFontColor('#a8a29e').setFontSize(9);
    sheet.getRange(row + 1, col).setValue(kpi[1]).setFontWeight('bold').setFontColor(COLORS.gold).setFontSize(18);
    sheet.getRange(row, col, 2, 2).merge();
  });
  row += 3;

  // ── Missing people ──
  if (missingPeople.length > 0) {
    sheet.getRange(row, 1).setValue('⚠️ Lipsesc: ' + missingPeople.join(', ')).setFontColor(COLORS.coral).setFontSize(10);
    sheet.getRange(row, 1, 1, 8).merge();
    row += 2;
  }

  // ── SECTION: Wake Time Distribution ──
  row = addSectionTitle_(sheet, row, '☀️ ORA DE TREZIRE');
  const wakeCounts = countValues_(responses, 3);
  row = addHorizontalBarChart_(sheet, row, wakeCounts, {
    '6-7': '🌅',
    '8-9': '☕',
    '10-11': '😴',
    '12+': '💀'
  });
  row++;

  // ── SECTION: Morning Drink ──
  row = addSectionTitle_(sheet, row, '☕ BĂUTURA DE DIMINEAȚĂ');
  const drinkCounts = countValues_(responses, 4);
  row = addHorizontalBarChart_(sheet, row, drinkCounts, {
    'espresso': '☕',
    'cappuccino': '🥛',
    'ceai': '🫖',
    'suc': '🧃',
    'apa': '💧',
    'nimic': '🚫'
  });
  row++;

  // ── SECTION: Food Preferences (multi-select) ──
  row = addSectionTitle_(sheet, row, '🍝 PREFERINȚE MÂNCARE');
  const foodCounts = countMultiValues_(responses, 5);
  row = addHorizontalBarChart_(sheet, row, foodCounts, {
    'pizza': '🍕',
    'pasta': '🍝',
    'seafood': '🦐',
    'carne': '🥩',
    'gelato': '🍦',
    'salata': '🥗'
  });
  row++;

  // ── SECTION: Food Adventure Level ──
  row = addSectionTitle_(sheet, row, '🌶️ NIVEL AVENTURĂ CULINARĂ');
  const adventureCounts = countValues_(responses, 6);
  row = addHorizontalBarChart_(sheet, row, adventureCounts, {
    'safe': '🐣',
    'curious': '🤔',
    'yolo': '🔥',
    'chef': '👨‍🍳'
  });
  row++;

  // ── SECTION: Drinks (multi-select) ──
  row = addSectionTitle_(sheet, row, '🥂 BĂUTURI PREFERATE');
  const bevCounts = countMultiValues_(responses, 8);
  row = addHorizontalBarChart_(sheet, row, bevCounts, {
    'vino': '🍷',
    'birra': '🍺',
    'cocktail': '🍹',
    'spritz': '🧡',
    'suc': '🧃',
    'apa': '💧'
  });
  row++;

  // ── SECTION: Alcohol Level Distribution ──
  row = addSectionTitle_(sheet, row, '🍻 NIVEL ALCOOL (0-5)');
  const alcoholData = responses.map(r => [r[1], parseInt(r[9]) || 0]).sort((a, b) => b[1] - a[1]);
  alcoholData.forEach(d => {
    sheet.getRange(row, 1).setValue(d[0]).setFontWeight('bold');
    sheet.getRange(row, 2).setValue(d[1]);
    sheet.getRange(row, 3).setValue(makeBar_(d[1], 5)).setFontColor(d[1] >= 4 ? COLORS.coral : COLORS.gold);
    const labels = ['Zero 🙏', 'Light', 'Social', 'Dolce vita 🍷', 'Party 🎉', 'Pro! 🥴'];
    sheet.getRange(row, 4).setValue(labels[d[1]] || '').setFontColor('#78716c').setFontSize(9);
    row++;
  });
  row++;

  // ── SECTION: Activities (multi-select) ──
  row = addSectionTitle_(sheet, row, '🏖️ ACTIVITĂȚI PREFERATE');
  const actCounts = countMultiValues_(responses, 10);
  row = addHorizontalBarChart_(sheet, row, actCounts, {
    'plaja': '🏖️',
    'vizite': '🏛️',
    'aventura': '🧗',
    'shopping': '🛍️',
    'food-tour': '🍽️',
    'nightlife': '🌙',
    'relax': '🧘',
    'sport': '⚽'
  });
  row++;

  // ── SECTION: Walking Tolerance ──
  row = addSectionTitle_(sheet, row, '🚶 TOLERANȚĂ MERS PE JOS');
  const walkCounts = countValues_(responses, 11);
  row = addHorizontalBarChart_(sheet, row, walkCounts, {
    'minimal': '🦥',
    'moderate': '🚶',
    'active': '🏃',
    'marathon': '🏋️'
  });
  row++;

  // ── SECTION: Games (multi-select) ──
  row = addSectionTitle_(sheet, row, '🎲 JOCURI PREFERATE');
  const gameCounts = countMultiValues_(responses, 12);
  row = addHorizontalBarChart_(sheet, row, gameCounts, {
    'carti': '🃏',
    'board': '🎲',
    'trivia': '🧠',
    'party': '🎉',
    'outdoor': '🏐',
    'video': '🎮',
    'drinking': '🍻',
    'nope': '😴'
  });
  row++;

  // ── SECTION: Vacation Style ──
  row = addSectionTitle_(sheet, row, '🏝️ STIL VACANȚĂ');
  const styleCounts = countValues_(responses, 14);
  row = addHorizontalBarChart_(sheet, row, styleCounts, {
    'planned': '📋',
    'mixed': '⚖️',
    'spontan': '🎲',
    'hammock': '🏝️'
  });
  row++;

  // ── SECTION: Pet Peeves ──
  row = addSectionTitle_(sheet, row, '😤 PET PEEVES');
  const peeveCounts = countMultiValues_(responses, 13);
  row = addHorizontalBarChart_(sheet, row, peeveCounts, {
    'noise-early': '🔊',
    'late-people': '⏰',
    'no-plan': '🤷',
    'too-much-plan': '📋',
    'nothing': '😎'
  });
  row++;

  // ── SECTION: Free text highlights ──
  row = addSectionTitle_(sheet, row, '🎵 MUZICĂ / MUST-DO / HARD NO');
  responses.forEach(r => {
    sheet.getRange(row, 1).setValue(r[1]).setFontWeight('bold').setFontColor(COLORS.gold);
    sheet.getRange(row, 2).setValue('🎵 ' + (r[15] || '-'));
    sheet.getRange(row, 3).setValue('✅ ' + (r[16] || '-'));
    sheet.getRange(row, 4).setValue('❌ ' + (r[17] || '-'));
    sheet.getRange(row, 5).setValue('🤫 ' + (r[18] || '-')).setFontColor('#78716c');
    row++;
  });
  row++;

  // ── Styling ──
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 200);
  sheet.setColumnWidth(3, 250);
  sheet.setColumnWidth(4, 250);
  sheet.setColumnWidth(5, 250);
  sheet.getRange(1, 1, row, 8).setFontFamily('Arial');
}

// ─── DETAILED BREAKDOWN (per person) ────────────────

function buildDetailedBreakdown_(sheet, responses) {
  sheet.setTabColor(COLORS.sea);
  let row = 1;

  sheet.getRange(row, 1).setValue('📋 DETALII PE PERSOANĂ').setFontSize(14).setFontWeight('bold').setFontColor(COLORS.sea);
  sheet.getRange(row, 1, 1, 6).merge().setBackground(COLORS.night);
  row += 2;

  const questionLabels = [
    { col: 3, label: 'Trezire', emoji: '🕐' },
    { col: 4, label: 'Băutură dimineață', emoji: '☕' },
    { col: 5, label: 'Mâncare', emoji: '🍝' },
    { col: 6, label: 'Aventură culinară', emoji: '🌶️' },
    { col: 7, label: 'Restricții', emoji: '🚫' },
    { col: 8, label: 'Băuturi', emoji: '🥂' },
    { col: 9, label: 'Alcool (0-5)', emoji: '🍻' },
    { col: 10, label: 'Activități', emoji: '🏖️' },
    { col: 11, label: 'Mers pe jos', emoji: '🚶' },
    { col: 12, label: 'Jocuri', emoji: '🎲' },
    { col: 13, label: 'Pet peeves', emoji: '😤' },
    { col: 14, label: 'Stil vacanță', emoji: '🏝️' },
    { col: 15, label: 'Muzică', emoji: '🎵' },
    { col: 16, label: 'Must-do', emoji: '✅' },
    { col: 17, label: 'Hard NO', emoji: '❌' },
    { col: 18, label: 'Secret', emoji: '🤫' },
  ];

  responses.forEach(r => {
    // Person header
    sheet.getRange(row, 1).setValue(r[1] + ' — Famiglia ' + r[2])
      .setFontSize(12).setFontWeight('bold').setFontColor(COLORS.gold);
    sheet.getRange(row, 1, 1, 4).merge().setBackground(COLORS.warm);
    row++;

    questionLabels.forEach(q => {
      sheet.getRange(row, 1).setValue(q.emoji + ' ' + q.label).setFontWeight('bold').setFontColor('#a8a29e');
      sheet.getRange(row, 2).setValue(r[q.col] || '—');
      row++;
    });

    row++; // spacing between people
  });

  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 350);
  sheet.getRange(1, 1, row, 4).setFontFamily('Arial');
}

// ─── COMPATIBILITY MATRIX ──────────────────────────

function buildCompatibilityMatrix_(sheet, responses) {
  sheet.setTabColor(COLORS.wine);
  let row = 1;

  sheet.getRange(row, 1).setValue('🤝 MATRICE COMPATIBILITATE').setFontSize(14).setFontWeight('bold').setFontColor(COLORS.wine);
  sheet.getRange(row, 1, 1, responses.length + 2).merge().setBackground(COLORS.night);
  row += 2;

  // Description
  sheet.getRange(row, 1).setValue('Scor bazat pe: Wake time, activities, food, drinks, walking, vacation style, games')
    .setFontColor('#78716c').setFontSize(9).setFontStyle('italic');
  sheet.getRange(row, 1, 1, 6).merge();
  row += 2;

  const names = responses.map(r => r[1]);

  // Header row
  sheet.getRange(row, 1).setValue('').setBackground(COLORS.warm);
  names.forEach((name, i) => {
    sheet.getRange(row, i + 2).setValue(name).setFontWeight('bold').setFontColor(COLORS.gold)
      .setBackground(COLORS.warm).setFontSize(9);
  });
  row++;

  // Matrix
  for (let i = 0; i < responses.length; i++) {
    sheet.getRange(row, 1).setValue(names[i]).setFontWeight('bold').setFontColor(COLORS.gold);

    for (let j = 0; j < responses.length; j++) {
      if (i === j) {
        sheet.getRange(row, j + 2).setValue('—').setHorizontalAlignment('center').setBackground('#292524');
      } else {
        const score = calculateCompatibility_(responses[i], responses[j]);
        sheet.getRange(row, j + 2)
          .setValue(score + '%')
          .setHorizontalAlignment('center')
          .setBackground(getScoreColor_(score))
          .setFontColor(score > 60 ? COLORS.night : '#e7e5e4')
          .setFontWeight(score > 75 ? 'bold' : 'normal');
      }
    }
    row++;
  }

  row += 2;

  // Top compatible pairs
  sheet.getRange(row, 1).setValue('🏆 TOP PERECHI COMPATIBILE').setFontSize(12).setFontWeight('bold').setFontColor(COLORS.gold);
  row++;

  const pairs = [];
  for (let i = 0; i < responses.length; i++) {
    for (let j = i + 1; j < responses.length; j++) {
      pairs.push({
        a: names[i],
        b: names[j],
        score: calculateCompatibility_(responses[i], responses[j])
      });
    }
  }
  pairs.sort((a, b) => b.score - a.score);

  const topN = Math.min(10, pairs.length);
  for (let i = 0; i < topN; i++) {
    const medal = i < 3 ? ['🥇', '🥈', '🥉'][i] : (i + 1) + '.';
    sheet.getRange(row, 1).setValue(medal + ' ' + pairs[i].a + ' ↔ ' + pairs[i].b);
    sheet.getRange(row, 2).setValue(pairs[i].score + '%')
      .setFontWeight('bold')
      .setFontColor(getScoreColor_(pairs[i].score));
    sheet.getRange(row, 3).setValue(makeBar_(pairs[i].score, 100));
    row++;
  }

  row += 2;

  // Least compatible (fun)
  sheet.getRange(row, 1).setValue('💥 CEL MAI PUȚIN COMPATIBILI (drama alert!)').setFontSize(12).setFontWeight('bold').setFontColor(COLORS.coral);
  row++;

  const bottom3 = pairs.slice(-3).reverse();
  bottom3.forEach((p, i) => {
    sheet.getRange(row, 1).setValue('💥 ' + p.a + ' vs ' + p.b);
    sheet.getRange(row, 2).setValue(p.score + '%').setFontColor(COLORS.coral);
    row++;
  });

  // Column widths
  for (let i = 1; i <= responses.length + 2; i++) {
    sheet.setColumnWidth(i, i === 1 ? 200 : 80);
  }
  sheet.getRange(1, 1, row, responses.length + 2).setFontFamily('Arial');
}

// ═══════════════════════════════════════════════════════════
//  HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

function getOrCreateSheet_(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  return sheet;
}

function addSectionTitle_(sheet, row, title) {
  sheet.getRange(row, 1).setValue(title).setFontSize(12).setFontWeight('bold').setFontColor(COLORS.gold);
  sheet.getRange(row, 1, 1, 5).merge().setBackground(COLORS.warm);
  return row + 1;
}

function countValues_(responses, colIdx) {
  const counts = {};
  responses.forEach(r => {
    const val = (r[colIdx] || '').toString().trim();
    if (val) counts[val] = (counts[val] || 0) + 1;
  });
  return counts;
}

function countMultiValues_(responses, colIdx) {
  const counts = {};
  responses.forEach(r => {
    const val = (r[colIdx] || '').toString();
    val.split(',').forEach(v => {
      v = v.trim();
      if (v) counts[v] = (counts[v] || 0) + 1;
    });
  });
  return counts;
}

function addHorizontalBarChart_(sheet, row, counts, emojiMap) {
  const total = Object.values(counts).reduce((s, v) => s + v, 0);
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  sorted.forEach(([key, count]) => {
    const emoji = (emojiMap && emojiMap[key]) || '';
    const pct = Math.round((count / total) * 100);
    const bar = makeBar_(count, Math.max(...Object.values(counts)));

    sheet.getRange(row, 1).setValue(emoji + ' ' + key);
    sheet.getRange(row, 2).setValue(count).setFontWeight('bold').setFontColor(COLORS.gold);
    sheet.getRange(row, 3).setValue(bar).setFontColor(COLORS.gold);
    sheet.getRange(row, 4).setValue(pct + '%').setFontColor('#78716c');

    // People who chose this
    const people = [];
    // (We'd need responses here, but for simplicity show count)
    row++;
  });

  return row;
}

function makeBar_(value, max) {
  if (max <= 0) return '';
  const filled = Math.round((value / max) * 20);
  return '█'.repeat(filled) + '░'.repeat(20 - filled);
}

function getScoreColor_(score) {
  if (score >= 80) return '#4ade80'; // green
  if (score >= 60) return '#fbbf24'; // amber
  if (score >= 40) return '#fb923c'; // orange
  return '#f87171'; // red
}

function getMissingPeople_(responses) {
  const allPeople = [
    'Paul', 'Roxana', 'Adela', 'Cezar',
    'Ionuț', 'Cristina', 'Lidia',
    'Cornel', 'Anamaria', 'Antonia', 'Amir', 'Aida',
    'Daniel', 'Angi',
    'Madalin', 'Paula'
  ];
  const responded = responses.map(r => r[1]);
  return allPeople.filter(p => !responded.includes(p));
}

function calculateCompatibility_(r1, r2) {
  let score = 0;
  let maxScore = 0;

  // Wake time (col 3) — exact match
  maxScore += 15;
  if (r1[3] && r2[3] && r1[3] === r2[3]) score += 15;
  else if (r1[3] && r2[3]) {
    const order = ['6-7', '8-9', '10-11', '12+'];
    const diff = Math.abs(order.indexOf(r1[3]) - order.indexOf(r2[3]));
    score += Math.max(0, 15 - diff * 5);
  }

  // Food preferences (col 5) — overlap
  maxScore += 15;
  const food1 = (r1[5] || '').split(',').map(s => s.trim()).filter(Boolean);
  const food2 = (r2[5] || '').split(',').map(s => s.trim()).filter(Boolean);
  if (food1.length && food2.length) {
    const overlap = food1.filter(f => food2.includes(f)).length;
    const maxPoss = Math.max(food1.length, food2.length);
    score += Math.round((overlap / maxPoss) * 15);
  }

  // Food adventure (col 6) — match
  maxScore += 10;
  if (r1[6] && r2[6] && r1[6] === r2[6]) score += 10;

  // Drinks (col 8) — overlap
  maxScore += 10;
  const drink1 = (r1[8] || '').split(',').map(s => s.trim()).filter(Boolean);
  const drink2 = (r2[8] || '').split(',').map(s => s.trim()).filter(Boolean);
  if (drink1.length && drink2.length) {
    const overlap = drink1.filter(d => drink2.includes(d)).length;
    const maxPoss = Math.max(drink1.length, drink2.length);
    score += Math.round((overlap / maxPoss) * 10);
  }

  // Alcohol level (col 9) — proximity
  maxScore += 10;
  const alc1 = parseInt(r1[9]) || 0;
  const alc2 = parseInt(r2[9]) || 0;
  score += Math.max(0, 10 - Math.abs(alc1 - alc2) * 3);

  // Activities (col 10) — overlap
  maxScore += 20;
  const act1 = (r1[10] || '').split(',').map(s => s.trim()).filter(Boolean);
  const act2 = (r2[10] || '').split(',').map(s => s.trim()).filter(Boolean);
  if (act1.length && act2.length) {
    const overlap = act1.filter(a => act2.includes(a)).length;
    const maxPoss = Math.max(act1.length, act2.length);
    score += Math.round((overlap / maxPoss) * 20);
  }

  // Walking (col 11) — match
  maxScore += 10;
  if (r1[11] && r2[11] && r1[11] === r2[11]) score += 10;
  else if (r1[11] && r2[11]) {
    const order = ['minimal', 'moderate', 'active', 'marathon'];
    const diff = Math.abs(order.indexOf(r1[11]) - order.indexOf(r2[11]));
    score += Math.max(0, 10 - diff * 4);
  }

  // Vacation style (col 14) — match
  maxScore += 10;
  if (r1[14] && r2[14] && r1[14] === r2[14]) score += 10;

  if (maxScore === 0) return 50;
  return Math.round((score / maxScore) * 100);
}
