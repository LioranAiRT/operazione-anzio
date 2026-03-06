// ═══════════════════════════════════════════════════════════
//  TEST DATA GENERATOR — Operazione Anzio
//  Generează 16 răspunsuri realiste și le trimite la Sheets
//  Rulează: node test-responses.js
// ═══════════════════════════════════════════════════════════

const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzPzs3LQXBC-CkyzM3mdhEmV6FTWaBfyo-B1WAX4sIuTfaKCbiV2-mZGC1RcmS3wGxH/exec';

const TEST_RESPONSES = [
  // ── FAMILIA SOIMAN ──
  {
    person: 'Paul',
    family: 'Soiman',
    wake_time: '8-9',
    morning_drink: 'espresso',
    food_pref: ['pizza', 'pasta', 'seafood', 'carne'],
    food_adventure: 'yolo',
    food_restrict: ['none'],
    drink_pref: ['vino', 'birra', 'spritz'],
    alcohol_level: 4,
    activity_pref: ['plaja', 'food-tour', 'nightlife', 'aventura'],
    walking: 'active',
    games: ['carti', 'trivia', 'drinking', 'party'],
    pet_peeves: ['late-people'],
    vacation_style: 'mixed',
    music: 'Subcarpați, Arctic Monkeys, Daft Punk, Italian house',
    must_do: 'Să găsesc cel mai bun restaurant de fructe de mare din Anzio',
    hard_no: 'Să stau toată ziua la plajă fără să fac nimic',
    secret: 'Am un spreadsheet secret cu toate restaurantele din Anzio deja evaluate'
  },
  {
    person: 'Roxana',
    family: 'Soiman',
    wake_time: '8-9',
    morning_drink: 'cappuccino',
    food_pref: ['pasta', 'gelato', 'seafood', 'salata'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['vino', 'spritz', 'cocktail'],
    alcohol_level: 3,
    activity_pref: ['plaja', 'shopping', 'vizite', 'food-tour'],
    walking: 'moderate',
    games: ['carti', 'party', 'board'],
    pet_peeves: ['no-plan'],
    vacation_style: 'mixed',
    music: 'Dua Lipa, Måneskin, pop italiano, Smiley',
    must_do: 'Să văd apusul de pe plajă cu un spritz în mână',
    hard_no: 'Nu mă trezi înainte de 8',
    secret: 'Am deja 3 outfituri planificate pentru fiecare zi'
  },
  {
    person: 'Adela',
    family: 'Soiman',
    wake_time: '8-9',
    morning_drink: 'suc',
    food_pref: ['pizza', 'pasta', 'gelato'],
    food_adventure: 'safe',
    food_restrict: ['none'],
    drink_pref: ['suc', 'apa'],
    alcohol_level: 0,
    activity_pref: ['plaja', 'shopping', 'aventura', 'sport'],
    walking: 'active',
    games: ['party', 'outdoor', 'video'],
    pet_peeves: ['nothing'],
    vacation_style: 'spontan',
    music: 'Olivia Rodrigo, Taylor Swift, Billie Eilish',
    must_do: 'Să fac poze mișto pentru Instagram',
    hard_no: 'Muzee plictisitoare',
    secret: 'Vreau să învăț să fac surfing dar mi-e frică de valuri'
  },
  {
    person: 'Cezar',
    family: 'Soiman',
    wake_time: '10-11',
    morning_drink: 'suc',
    food_pref: ['pizza', 'carne', 'gelato'],
    food_adventure: 'safe',
    food_restrict: ['none'],
    drink_pref: ['suc', 'apa'],
    alcohol_level: 0,
    activity_pref: ['plaja', 'sport', 'aventura'],
    walking: 'active',
    games: ['video', 'outdoor', 'party'],
    pet_peeves: ['noise-early'],
    vacation_style: 'spontan',
    music: 'Travis Scott, gaming soundtracks, Imagine Dragons',
    must_do: 'Să joc fotbal pe plajă în fiecare zi',
    hard_no: 'Să mă trezesc devreme',
    secret: 'Iau Switch-ul cu mine și nu spun nimănui'
  },

  // ── FAMILIA BETA ──
  {
    person: 'Ionuț',
    family: 'Beta',
    wake_time: '6-7',
    morning_drink: 'espresso',
    food_pref: ['carne', 'pizza', 'pasta', 'seafood'],
    food_adventure: 'yolo',
    food_restrict: ['none'],
    drink_pref: ['birra', 'vino', 'spritz'],
    alcohol_level: 4,
    activity_pref: ['plaja', 'aventura', 'sport', 'nightlife'],
    walking: 'marathon',
    games: ['carti', 'outdoor', 'drinking'],
    pet_peeves: ['late-people'],
    vacation_style: 'spontan',
    music: 'Manele, reggaeton, Romanian hits, Florin Salam',
    must_do: 'Să pescuiesc cel puțin o dată',
    hard_no: 'Să stau la coadă la muzee',
    secret: 'Am luat deja bilete la un meci de fotbal în Roma și n-am zis nimănui'
  },
  {
    person: 'Cristina',
    family: 'Beta',
    wake_time: '8-9',
    morning_drink: 'cappuccino',
    food_pref: ['pasta', 'pizza', 'gelato', 'salata'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['vino', 'cocktail', 'spritz'],
    alcohol_level: 3,
    activity_pref: ['plaja', 'shopping', 'food-tour', 'vizite'],
    walking: 'moderate',
    games: ['carti', 'party', 'board'],
    pet_peeves: ['no-plan', 'noise-early'],
    vacation_style: 'mixed',
    music: 'Ed Sheeran, Adele, pop românesc, Irina Rimes',
    must_do: 'O zi de shopping în Roma',
    hard_no: 'Sport extrem sau lucruri periculoase',
    secret: 'Am un fond secret de shopping pe care Ionuț nu-l știe'
  },
  {
    person: 'Lidia',
    family: 'Beta',
    wake_time: '10-11',
    morning_drink: 'cappuccino',
    food_pref: ['pasta', 'pizza', 'gelato'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['cocktail', 'spritz', 'suc'],
    alcohol_level: 2,
    activity_pref: ['plaja', 'shopping', 'nightlife', 'relax'],
    walking: 'moderate',
    games: ['party', 'trivia', 'drinking'],
    pet_peeves: ['noise-early'],
    vacation_style: 'spontan',
    music: 'Bad Bunny, Doja Cat, The Weeknd, reggaeton',
    must_do: 'Beach party!',
    hard_no: 'Să mă trezesc înainte de 10',
    secret: 'Am un TikTok cu 5000 followers și nimeni din familie nu știe'
  },

  // ── FAMILIA DUMA ──
  {
    person: 'Cornel',
    family: 'Duma',
    wake_time: '6-7',
    morning_drink: 'espresso',
    food_pref: ['carne', 'pizza', 'seafood'],
    food_adventure: 'yolo',
    food_restrict: ['none'],
    drink_pref: ['birra', 'vino'],
    alcohol_level: 3,
    activity_pref: ['plaja', 'vizite', 'sport', 'aventura'],
    walking: 'active',
    games: ['carti', 'outdoor'],
    pet_peeves: ['late-people', 'no-plan'],
    vacation_style: 'planned',
    music: 'Rock clasic, Pink Floyd, Queen, Dire Straits',
    must_do: 'Vizită la ruinele romane din Anzio',
    hard_no: 'Cluburi și muzică tare noaptea',
    secret: 'Ronchez tare dar neg cu vehemență'
  },
  {
    person: 'Anamaria',
    family: 'Duma',
    wake_time: '8-9',
    morning_drink: 'ceai',
    food_pref: ['pasta', 'seafood', 'salata', 'gelato'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['vino', 'apa', 'suc'],
    alcohol_level: 2,
    activity_pref: ['plaja', 'vizite', 'shopping', 'relax'],
    walking: 'moderate',
    games: ['carti', 'board', 'party'],
    pet_peeves: ['noise-early'],
    vacation_style: 'mixed',
    music: 'Andrea Bocelli, muzică italiană, Loredana, pop',
    must_do: 'Să gătesc o masă românească pentru toți, cu ingrediente italiene',
    hard_no: 'Să stau departe de copii toată ziua',
    secret: 'Am un jurnal de vacanță pe care îl scriu în secret de 10 ani'
  },
  {
    person: 'Antonia',
    family: 'Duma',
    wake_time: '10-11',
    morning_drink: 'cappuccino',
    food_pref: ['pizza', 'pasta', 'gelato'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['cocktail', 'spritz', 'suc'],
    alcohol_level: 1,
    activity_pref: ['plaja', 'shopping', 'nightlife', 'relax'],
    walking: 'moderate',
    games: ['party', 'trivia', 'board'],
    pet_peeves: ['too-much-plan'],
    vacation_style: 'spontan',
    music: 'Olivia Rodrigo, Harry Styles, k-pop, charli xcx',
    must_do: 'Gelato în fiecare zi, minim de 2 ori',
    hard_no: 'Drumeții lungi pe căldură',
    secret: 'Citesc fan fiction și asta e cel mai mare secret al meu'
  },
  {
    person: 'Amir',
    family: 'Duma',
    wake_time: '10-11',
    morning_drink: 'suc',
    food_pref: ['pizza', 'carne', 'gelato'],
    food_adventure: 'safe',
    food_restrict: ['none'],
    drink_pref: ['suc', 'apa'],
    alcohol_level: 0,
    activity_pref: ['plaja', 'sport', 'aventura'],
    walking: 'active',
    games: ['video', 'outdoor', 'party'],
    pet_peeves: ['too-much-plan'],
    vacation_style: 'spontan',
    music: 'Gaming music, trap, Eminem',
    must_do: 'Să fac snorkeling',
    hard_no: 'Vizite la muzee',
    secret: 'Sunt mai bun la FIFA decât Cezar dar îl las să câștige uneori'
  },
  {
    person: 'Aida',
    family: 'Duma',
    wake_time: '8-9',
    morning_drink: 'ceai',
    food_pref: ['pasta', 'pizza', 'gelato', 'salata'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['suc', 'apa'],
    alcohol_level: 0,
    activity_pref: ['plaja', 'shopping', 'relax', 'vizite'],
    walking: 'moderate',
    games: ['board', 'party', 'trivia'],
    pet_peeves: ['nothing'],
    vacation_style: 'mixed',
    music: 'Taylor Swift, Disney soundtracks, ABBA',
    must_do: 'Să fac cel puțin o excursie cu barca',
    hard_no: 'Insecte. Orice cu insecte.',
    secret: 'Am un jurnal secret unde desenez pe toți din familie'
  },

  // ── FAMILIA COCHIORCA ──
  {
    person: 'Daniel',
    family: 'Cochiorca',
    wake_time: '8-9',
    morning_drink: 'espresso',
    food_pref: ['pizza', 'pasta', 'seafood', 'carne'],
    food_adventure: 'chef',
    food_restrict: ['none'],
    drink_pref: ['vino', 'birra', 'spritz'],
    alcohol_level: 3,
    activity_pref: ['food-tour', 'plaja', 'nightlife', 'vizite'],
    walking: 'active',
    games: ['carti', 'drinking', 'party', 'outdoor'],
    pet_peeves: ['late-people'],
    vacation_style: 'mixed',
    music: 'Italian classics, Lucio Dalla, Måneskin, house music',
    must_do: 'Să le arăt tuturor adevărata bucătărie italiană — nu turistică',
    hard_no: 'Restaurante turistice cu meniuri traduse în 5 limbi',
    secret: 'Știu deja proprietarul celui mai bun restaurant din Anzio'
  },
  {
    person: 'Angi',
    family: 'Cochiorca',
    wake_time: '8-9',
    morning_drink: 'cappuccino',
    food_pref: ['pasta', 'seafood', 'gelato', 'salata'],
    food_adventure: 'chef',
    food_restrict: ['none'],
    drink_pref: ['vino', 'spritz', 'cocktail'],
    alcohol_level: 2,
    activity_pref: ['plaja', 'shopping', 'food-tour', 'relax'],
    walking: 'moderate',
    games: ['party', 'carti', 'board'],
    pet_peeves: ['noise-early', 'no-plan'],
    vacation_style: 'planned',
    music: 'Pop italiano, Laura Pausini, Eros Ramazzotti, Coldplay',
    must_do: 'Ziua de plajă perfectă: carte, spritz, mare',
    hard_no: 'Excursii obositoare pe căldura de 40 de grade',
    secret: 'Am un Pinterest board cu 200 de pins despre vacanța asta'
  },

  // ── MADALIN & PAULA ──
  {
    person: 'Madalin',
    family: 'Cochiorca-extended',
    wake_time: '8-9',
    morning_drink: 'espresso',
    food_pref: ['pizza', 'carne', 'pasta', 'seafood'],
    food_adventure: 'yolo',
    food_restrict: ['none'],
    drink_pref: ['birra', 'vino', 'spritz', 'cocktail'],
    alcohol_level: 4,
    activity_pref: ['plaja', 'nightlife', 'sport', 'food-tour'],
    walking: 'active',
    games: ['carti', 'drinking', 'outdoor', 'party'],
    pet_peeves: ['too-much-plan'],
    vacation_style: 'spontan',
    music: 'Rock alternativ, Nirvana, RHCP, electronic',
    must_do: 'Jet ski sau ceva cu adrenalină',
    hard_no: 'Să stăm toți în casă pe ploaie fără alcool',
    secret: 'Fac grătar mai bun ca oricine din grup dar las pe alții să creadă altceva'
  },
  {
    person: 'Paula',
    family: 'Cochiorca-extended',
    wake_time: '8-9',
    morning_drink: 'ceai',
    food_pref: ['pasta', 'seafood', 'salata', 'gelato'],
    food_adventure: 'curious',
    food_restrict: ['none'],
    drink_pref: ['vino', 'cocktail', 'apa'],
    alcohol_level: 2,
    activity_pref: ['plaja', 'vizite', 'shopping', 'relax'],
    walking: 'moderate',
    games: ['board', 'trivia', 'party'],
    pet_peeves: ['noise-early', 'late-people'],
    vacation_style: 'planned',
    music: 'Lofi, jazz, soul, Amy Winehouse',
    must_do: 'Un sunset romantic pe plajă cu un pahar de vin',
    hard_no: 'Activități fizice extreme',
    secret: 'Citesc horoscopul în fiecare dimineață și planific ziua după el'
  }
];

// ─── SEND ALL RESPONSES ──────────────────────────────

async function sendAll() {
  console.log('🚀 Sending ' + TEST_RESPONSES.length + ' test responses...\n');

  for (let i = 0; i < TEST_RESPONSES.length; i++) {
    const resp = TEST_RESPONSES[i];
    resp.timestamp = new Date(Date.now() - (TEST_RESPONSES.length - i) * 3600000).toISOString();

    console.log(`[${i + 1}/${TEST_RESPONSES.length}] 📨 ${resp.person} (${resp.family})...`);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resp),
        redirect: 'follow'
      });

      // Google Apps Script redirects, so we follow
      const text = await res.text();
      let result;
      try { result = JSON.parse(text); } catch { result = { raw: text.substring(0, 100) }; }

      if (result.status === 'success') {
        console.log(`   ✅ ${resp.person} saved!`);
      } else {
        console.log(`   ⚠️ ${resp.person}: ${JSON.stringify(result)}`);
      }
    } catch (err) {
      console.log(`   ❌ ${resp.person} FAILED: ${err.message}`);
    }

    // Wait 2 seconds between requests to not overwhelm the API
    if (i < TEST_RESPONSES.length - 1) {
      await new Promise(r => setTimeout(r, 2000));
    }
  }

  console.log('\n✅ Done! Check your Google Sheet for results.');
  console.log('📊 Then run buildDashboard() in Apps Script to see the dashboard.');
}

sendAll();
