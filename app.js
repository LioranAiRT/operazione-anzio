// ═══════════════════════════════════════════════════════════
//  OPERAZIONE ANZIO — MISSIONE 2026
//  App Logic & Data
// ═══════════════════════════════════════════════════════════

// ─── DATA ──────────────────────────────────────────────────

const MISSION_DATE = new Date('2026-06-17T10:00:00+02:00');

const PEOPLE = [
  // Fam. Soiman
  { name: 'Paul', emoji: '☕', trait: 'The Strategist / Il Professore', country: '🇷🇴', family: 'Soiman', age: '30-35' },
  { name: 'Roxana', emoji: '🌺', trait: 'The Elegant Planner', country: '🇷🇴', family: 'Soiman', age: '30-35' },
  { name: 'Adela', emoji: '🌟', trait: 'The Disciplined Star', country: '🇷🇴', family: 'Soiman', age: '10-15' },
  { name: 'Cezar', emoji: '⚔️', trait: 'Il Piccolo Gladiatore', country: '🇷🇴', family: 'Soiman', age: '10-15' },
  // Fam. Beta
  { name: 'Ionuț', emoji: '💼', trait: 'Il Re dei Hustle / Self-Made King', country: '🇬🇧', family: 'Beta', age: '30-35' },
  { name: 'Cristina', emoji: '👑', trait: 'British Connection / La Regina', country: '🇬🇧', family: 'Beta', age: '30-35' },
  { name: 'Medeea', emoji: '👶', trait: 'La Principessa (1 an)', country: '🇬🇧', family: 'Beta', age: '1' },
  { name: 'Lidia', emoji: '🦋', trait: 'La Libertina / Free Spirit', country: '🇬🇧', family: 'Cochiorca — Lidia', age: '20-25' },
  // Fam. Duma
  { name: 'Cornel', emoji: '🔧', trait: 'Il Meccanico / Mr. Fix-It', country: '🇷🇴', family: 'Duma', age: '40-45' },
  { name: 'Anamaria', emoji: '🏡', trait: 'La Mamma Suprema', country: '🇷🇴', family: 'Duma', age: '40-45' },
  { name: 'Antonia', emoji: '🔥', trait: 'La Ribelle Adolescente', country: '🇷🇴', family: 'Duma', age: '16-20' },
  { name: 'Amir', emoji: '🚀', trait: 'L\'Avventuriero / Adventure Boy', country: '🇷🇴', family: 'Duma', age: '10-15' },
  { name: 'Aida', emoji: '🗣️', trait: 'La Chiacchierona (vorbește NON-STOP)', country: '🇷🇴', family: 'Duma', age: '10-15' },
  // Riki — iubitul Antoniei (agent independent, nu e în familia Duma)
  { name: 'Riki', emoji: '⚡', trait: 'Il Coraggioso / Tânărul Dârz', country: '🇷🇴', family: 'Iubitul Antoniei', age: '16-20' },
  // Fam. Cochiorca — Dani & Angi
  { name: 'Daniel', emoji: '💎', trait: 'Italiano Vero / Cripto King', country: '🇮🇹', family: 'Cochiorca — Dani & Angi', age: '30-35' },
  { name: 'Angi', emoji: '💃', trait: 'La Fashionista Ribelle', country: '🇮🇹', family: 'Cochiorca — Dani & Angi', age: '30-35' },
  // Fam. Cochiorca — Madalin & Paula
  { name: 'Madalin', emoji: '🏗️', trait: 'The Silent Builder', country: '🇮🇹', family: 'Cochiorca — Madalin & Paula', age: '30-35' },
  { name: 'Paula', emoji: '🌸', trait: 'The Peaceful Soul', country: '🇮🇹', family: 'Cochiorca — Madalin & Paula', age: '35-40' },
];

const LOCATIONS = [
  'Terasa cu vedere la mare',
  'Plaja principală din Anzio',
  'Portul de pescari',
  'Drumul spre Roma (km necunoscut)',
  'Bucătăria casei de vacanță',
  'Balconul de la etaj, ora 3 noaptea',
  'Piața centrală din Anzio',
  'Restaurantul de pe faleză',
  'Grădinița cu lămâi din spatele casei',
  'Un bar obscur descoperit "din greșeală"',
  'La piață, printre pești proaspeți',
  'Pe treptele bisericii din centru',
  'Într-un taxi spre destinație necunoscută',
  'La gelateria de pe colț, round #3',
  'Pe plajă, exact unde nu e umbrelă',
  'În hamacul de care nimeni nu știa',
  'La magazinul de suveniruri, ora 22:00',
  'Pe scările care "duc undeva"',
  'În fața unui monument complet necunoscut',
  'La pescăria locală, negociind cu mâinile',
];

// Paired incidents — fiecare event are outcomes corelate logic
const INCIDENT_PAIRS = [
  { event: 'A comandat al {n}-lea espresso și nu e nici măcar prânz', outcomes: [
    'Baristul a ridicat o sprânceană dar a servit fără comentarii. Professionista fino alla fine.',
    'Mâinile tremură vizibil dar moralul e la cote istorice. Caffè is life.',
    'Chelnerul a adus dublu din oficiu: "Signore, lo vedo che ne ha bisogno."',
  ]},
  { event: 'A început o dezbatere filozofică la ora 2 noaptea despre sensul vieții', outcomes: [
    'Chelnerul a adus limoncello "din casă" ca să închidă discuția odată. A funcționat 5 minute.',
    'Vecinii de vilă au aplaudat sarcastic de pe balcon la ora 3. Standing ovation ironic.',
    'Nimeni nu a câștigat dezbaterea dar toți au pierdut 2 ore di sonno. Worth it? Forse.',
  ]},
  { event: 'A încercat să comande în "italiană" cu accent dubios', outcomes: [
    'Chelnerul a adus exact opusul a ce s-a comandat. Nimeni nu e surprins. Nessuno.',
    'A primit aplauze sarcastice de la italianul de la masa vecină. Bravo, turista.',
    'Chelnerul vorbea de fapt română. Plot twist devastator.',
  ]},
  { event: 'S-a pierdut intenționat pe drum spre plajă "ca să exploreze"', outcomes: [
    'A descoperit un bar secret cu cel mai bun spritz din Anzio. Accidental genius.',
    'A ajuns în alt cartier. Google Maps a capitulat și el. Quel tipo.',
    'S-a întors după 2 ore cu o poveste incredibilă și zero dovezi. Classico.',
  ]},
  { event: 'A adormit la soare fără cremă solară exact la prânz', outcomes: [
    'Arată ca un gambero alla griglia. Farmacia din colț a avut profit record.',
    'A inventat un nou tip de bronz: "gradient dramatic unilateral". Nu e flattering.',
    'Aloe vera stocks in Anzio au crescut cu 400%. Coincidență? Nu.',
  ]},
  { event: 'A comandat pasta round #{n} — "ultima, prometto"', outcomes: [
    'Chelnerul a adus direct toată oala. "Così risparmiamo tempo, signore."',
    'A primit o stea Michelin imaginară din partea grupului pentru dedicare culinară.',
    'Brăcile pantalonilor au trimis un SOS. Situația e critica ma deliziosa.',
  ]},
  { event: 'A explicat crypto și blockchain unui pescar local 40 minute', outcomes: [
    'Pescarul a fost impresionat și a oferit pește gratis. ROI: excellent, unexpected.',
    'Pescarul a zis "Boh" și a plecat. Cea mai sinceră recenzie din crypto history.',
    'Pescarul investește acum în Bitcoin. Accountability: zero. Regrete: TBD.',
  ]},
  { event: 'A fotografiat al {n}-lea apus identic consecutiv', outcomes: [
    'Instagram story-ul a primit 3 like-uri, toate de la mamă. Sufficient validation.',
    'Camera filmului s-a umplut. 847 poze cu același apus. Toate "unice".',
    'National Geographic nu a sunat. Încă. Dar speranța more last.',
  ]},
  { event: 'A refuzat categoric să iasă din mare de 3+ ore', outcomes: [
    'A primit statut de cetățean onorific al Mării Tireniene. Unofficial ma sentito.',
    'Degetele arată ca niște prune uscate dar sufletul strălucește. Priorities.',
    'Salvamar-ul a renunțat și el. "Lascialo stare, è felice."',
  ]},
  { event: 'A cântat pe terasă solo, fără public solicitat și fără talent', outcomes: [
    'Vecinii au aplaudat. Sarcastic. Bis nu a fost cerut. Mai bine.',
    'Un câine a urlat acompaniament. Singura formă de apreciere onestă.',
    'Chelnerul a oferit vin gratis — condiția: să se oprească. Deal accepted.',
  ]},
  { event: 'A declarat public că se mută definitiv în Italia', outcomes: [
    'Declarația a fost înregistrată. Se repetă la fiecare vacanță din 2019. File: growing.',
    'Localnicii au zâmbit politicos. Au mai auzit-o de 10.000 ori de la turiști.',
    'A doua zi a vrut espresso românesc. Criza de identitate: activated.',
  ]},
  { event: 'A confundat sarea cu zahărul la micul dejun', outcomes: [
    'A descoperit că espresso-ul cu sare e "un acquired taste". Narrator: nu e.',
    'Fața a spus totul. Cuvintele nu au mai fost necesare. Zero words, max drama.',
    'A declarat public că "de fapt, e bun". Nimeni nu l-a crezut. Nessuno.',
  ]},
  { event: 'A negociat 20 minute pentru un magnet de frigider de €2', outcomes: [
    'A primit magnetul la €1.80 și satisfacția unei victorii pirrice. Erou de budget.',
    'Vânzătorul a ridicat prețul la €3 din principiu. Capitalism italian: activated.',
    'Negocierea a durat mai mult decât magnetul va fi pe frigider. Perspective.',
  ]},
  { event: 'A susținut cu tărie că știe un shortcut secret prin Anzio', outcomes: [
    'Grupul a ajuns în alt oraș. Google Maps a afișat semn de întrebare.',
    'Funcționează și fără shortcut, dar cu 2 ore și 3 dezbateri în plus.',
    'Shortcut-ul era de fapt mai lung cu 1.5 km. Nimeni nu e surprins. Nessuno.',
  ]},
  { event: 'A spus "ragazzi" de {n} ori într-o oră, record personal', outcomes: [
    'Localnicii l-au adoptat informal. E acum parte din comunitate. Honorary Italian.',
    'Italianul de la masa 5 a cerut autograf. "Sei più italiano di me, amico."',
    'A primit un diploma imaginară de la Accademia della Crusca. Magna cum ragazzi.',
  ]},
  { event: 'A mâncat o pizza întreagă "din greșeală" la ora 23', outcomes: [
    'Pizza a dispărut în 8 minute. "Era solo una piccola." Era 40cm diametru.',
    'A susținut că "e ultima". Chelnerul a zâmbit. Ambii știau că minte. Classico.',
    'A doua zi, la aceeași masă, același chelner: "Di nuovo tu?" Sì, di nuovo.',
  ]},
  { event: 'A rămas blocat/ă în hamac 45 de minute strategic', outcomes: [
    'A fost salvat/ă de un copil de 6 ani care a rezolvat situația în 10 secunde.',
    'A declarat că "de fapt, e confortabil". Nimeni nu l-a ajutat. Character building.',
    'A adormit acolo. S-a trezit la apus. Cel mai bun nap din istoria vacanțelor.',
  ]},
  { event: 'A încercat să pescuiască cu mâinile goale în port', outcomes: [
    'Pescarii profesioniști au filmat totul. E viral pe Facebook Anzio.',
    'Un pește l-a lovit accidental. Victoria a fost declarată unilateral.',
    'Toată plaja a aplaudat. Niciun martor nu a confirmat. Légende urbaine.',
  ]},
  { event: 'A comandat o sticlă de vin "pentru masă" dar era singur/ă', outcomes: [
    'Sticla a dispărut în 45 minute. "Era un vin ușor, nu conta." Sure.',
    'Chelnerul a adus sticla întreagă, preventiv, fără să bată un ochi.',
    'A doua zi, la bar, chelnerul l-a recunoscut. "Il solito?" Deja. Day 2.',
  ]},
  { event: 'A dat sfaturi de business & hustle unui chelner în timpul serviciului', outcomes: [
    'Chelnerul a demisionat a doua zi. Face acum dropshipping. Responsabilitate: TBD.',
    'Chelnerul a refuzat politicos să mai servească masa. "Basta consulenze, signore."',
    'Ospătarul a sunat la patron. Patronul a venit personal. "Di cosa parlate?"',
  ]},
  { event: 'A tradus greșit meniul și a primit calamar în loc de salată', outcomes: [
    'A mâncat totul cu un zâmbet fals și lacrimi neadmise. Brave soul.',
    'A descoperit că de fapt adoră calamar. Greșeala: best decision ever.',
    'A cerut meniul în engleză. Nu exista. Survival mode: reactivated.',
  ]},
  { event: 'A organizat un tur ghidat neautorizat prin centrul vechi', outcomes: [
    'Turiștii au aplaudat. Ghidul oficial din zonă a cerut CV-ul. Plot twist.',
    'A povestit o legendă inventată pe loc. Toți au crezut-o. Master storyteller.',
    'Povestea e de acum parte din folclorul local. Anonymous tour guide legacy.',
  ]},
  { event: 'A refuzat să folosească GPS-ul "din principiu și onoare"', outcomes: [
    'Grupul a votat unanim: nu mai e responsabil de navigație. Veto permanent.',
    'A ajuns la destinație. Cu 2 ore întârziere. "Dar am văzut lucruri noi!"',
    'A întrebat 7 localnici direcții. Fiecare a arătat în altă direcție. L\'Italia.',
  ]},
  { event: 'A dansat cu un local la o petrecere de stradă improvizată', outcomes: [
    'S-a creat o legendă urbană în Anzio. "Lo straniero che balla come un pazzo."',
    'A fost invitat/ă la nunta fiicei localnicului. Data: 2027. Calendar: blocked.',
    'Cineva a filmat. Nimeni nu recunoaște. Video-ul e pe TikTok cu 12 views.',
  ]},
  { event: 'A cumpărat 4 kg de mozzarella "ca souvenir gastronomic"', outcomes: [
    'Mozzarella a fost consumată integral în drum spre casă. Zero souvenir, zero regrets.',
    'Bagajul a mirosit tot drumul. Vama a avut întrebări. Experiența: stressful.',
    'A declarat public: "Mozzarella e cel mai bun souvenir." Hard to argue. Veramente.',
  ]},
  { event: 'A explicat istoria detaliată a României unui vânzător de gelato', outcomes: [
    'Vânzătorul a oferit o cupă gratis. "Per la cultura, signore! Educativo."',
    'Vânzătorul a adormit la cuvântul "Dacii". Gelato-ul s-a topit. Tragic.',
    'Au descoperit că au rude comune. Globalizare: confirmed. Mozzarella: shared.',
  ]},
  { event: 'A inițiat un WhatsApp group cu pescarii din port', outcomes: [
    'Grupul are acum 34 de membri și planifică o excursie. Networking: Italian edition.',
    'Pescarii trimit poze cu pești la ora 5 dimineața. Regret: instant.',
    'A primit 47 de voice messages în dialect napoletan. Understanding: 0%. Vibes: immense.',
  ]},
];

// ─── GUIDA TURISTICA DATA ──────────────────────────────────

const GUIDE_CATEGORIES = [
  { id: 'distractive', emoji: '🎉', label: 'Distractive / Fun / Divertente', color: '#f59e0b', desc: 'Activități care te fac să uiți că ai lăsat aragazul pornit acasă' },
  { id: 'amuzante', emoji: '😂', label: 'Amuzante / Funny / Buffo', color: '#22d3ee', desc: 'Chestii care par normale dar devin hilare cu grupul potrivit' },
  { id: 'plictisit', emoji: '🥱', label: 'Când te-a luat plictiseala / Bored AF / Che noia', color: '#a855f7', desc: 'Când ai terminat tot ce era pe Netflix și wifi-ul merge greu' },
  { id: 'nebuni', emoji: '🤪', label: 'Doar pt nebuni / Only for crazy / Solo pazzi', color: '#f43f5e', desc: 'Nu ne asumăm responsabilitatea. Semnezi singur formularul.' },
  { id: 'relaxante', emoji: '🧘', label: 'Relaxante / Chill / Rilassante', color: '#22c55e', desc: 'Quando il cervello dice BASTA și vrei doar liniște' },
  { id: 'obosesti', emoji: '🥾', label: 'Să obosești vizitând / Walk till you drop / Camminare fino a morire', color: '#f97316', desc: 'Ți-ai luat adidași? Bine. O să-i distrugi.' },
  { id: 'copii', emoji: '👶', label: 'Pentru copii / For kids / Per bambini', color: '#38bdf8', desc: 'Activități kid-friendly, parent-survival-mode included' },
  { id: 'mixt', emoji: '👨‍👩‍👧‍👦', label: 'Mixt adulți-copii / Family chaos / Famiglia pazza', color: '#a3e635', desc: 'Adulții pretind că se distrează pentru copii. Copiii chiar se distrează.' },
  { id: 'ras', emoji: '🤣', label: 'Te caci pe tine de râs / ROFL / Morire dal ridere', color: '#fde68a', desc: 'Dacă nu râzi, verifică pulsul' },
];

const GUIDE_ACTIVITIES = [
  // ── DISTRACTIVE ──
  { cat: 'distractive', title: '🚤 Gita in barca la Ponza', desc: 'Iei un ferry, mergi pe insula Ponza, bei spritz cu vedere la mare turchese. Easy peasy, limoncello squeezy.', tip: 'Booking: dimineața devreme. Sau nu — surprizele fac parte din aventură.', duration: 'Full day', cost: '€€', intensity: '🌊🌊' },
  { cat: 'distractive', title: '🎣 Pescuit cu localnicii', desc: 'Te duci în port, găsești un pescar cu faccia simpatica, și-l convingi să te ia. Nu contează că nu ai experiență — entuziasmul e totul.', tip: 'Ia cappello și cremă solară. Peștele vine când vrea el, nu când vrei tu.', duration: '3-4 ore', cost: '€', intensity: '🐟🐟' },
  { cat: 'distractive', title: '🍕 Pizza-making class cu nonna locală', desc: 'Cauți un curs de pizza fatto in casa. Framânți aluatul ca un profesionist (sau nu), pui toppings, aștepți 2 minute magice la cuptor. Mănânci totul.', tip: 'Copiii adoră asta. Adulții și mai mult. Toată lumea iese cu făină pe nas.', duration: '2-3 ore', cost: '€€', intensity: '🍕🍕' },
  { cat: 'distractive', title: '🏖️ Beach volleyball cu stranieri', desc: 'Stabiliment balneare au fileu. Provoci germanii de pe plajă. Win or lose, afterwards: birra per tutti.', tip: 'Formează echipa dinainte. Sau improvizează — e mai divertente.', duration: '1-2 ore', cost: 'Gratis', intensity: '💪💪' },
  { cat: 'distractive', title: '🛵 Scooter rental — explori come un vero italiano', desc: 'Închiriezi un Vespa sau scooter, pui ochelari de soare, și te crezi in "La Dolce Vita". Vântul în păr, zero responsabilități.', tip: 'Patentă obligatorie. Și calmul nervilor pe drumurile italiene.', duration: 'Half day', cost: '€€', intensity: '🛵🛵' },
  { cat: 'distractive', title: '🍷 Wine tasting în Castelli Romani', desc: 'La 30 min de Anzio, colinele Castelli Romani au cantine cu vin de te lingi pe degete. Frascati, Marino — pick your poison (literally).', tip: 'Designated driver obligatoriu. Sau taxi. Sau rămâi acolo, nimeni nu judecă.', duration: 'Half day', cost: '€€', intensity: '🍷🍷🍷' },

  // ── AMUZANTE ──
  { cat: 'amuzante', title: '🇮🇹 Concurs de accent italian', desc: 'Fiecare persoană trebuie să comande ceva la bar cu cel mai convingător accent italian. Chelnerul votează câștigătorul. Premio: gelato gratis (plătit de perdant).', tip: 'Folosește mâinile. MULT. Dacă nu gesticulezi, nici nu contează.', duration: '30 min', cost: '€', intensity: '🤌🤌🤌' },
  { cat: 'amuzante', title: '🗺️ Navigare fără GPS — metoda antica', desc: 'Alegeți o destinație, puneți telefoanele în buzunar, și navigați doar cu harta pe hârtie + întrebând localnici. Spoiler: vă pierdeți. E parte din experiență.', tip: 'Aveți grijă să nu ajungeți în Napoli din greșeală. Sau do it, whatever.', duration: '2-3 ore', cost: 'Gratis', intensity: '🧭🧭' },
  { cat: 'amuzante', title: '🎤 Karaoke italiano pe terasă', desc: 'Puneți YouTube pe boxa portabilă, alegeți Celentano, Pausini, sau Bocelli, și cântați ca și cum nimeni nu ascultă. Vecinii ascultă. Vecinii judecă. Vecinii aplaudă (sarcastic).', tip: 'După 2 pahare de vin, TOȚI sunteți Pavarotti. Guaranteed.', duration: '1-2 ore', cost: 'Gratis', intensity: '🎵🎵' },
  { cat: 'amuzante', title: '📸 Photo challenge: Cel mai italian moment', desc: 'Fiecare face o poză care surprinde "the most Italian thing ever". Votul se face seara la cină. Premiul: nu plătești vinul.', tip: 'Momente câștigătoare clasice: bunica pe scaun în fața casei, pisică pe Vespa, 3 italieni gesticulând simultan.', duration: 'Full day', cost: 'Gratis', intensity: '📷📷' },
  { cat: 'amuzante', title: '🛒 Piață challenge: Cumpără cu gesturi', desc: 'Mergeți la mercato locale și cumpărați ingrediente DOAR prin gesturi și mimă. Zero cuvinte. Vânzătorul decide ce primiți.', tip: 'Ce poate merge greșit? Totul. De aceea e amuzant.', duration: '1 oră', cost: '€', intensity: '🤌🤌' },

  // ── CÂND EȘTI PLICTISIT ──
  { cat: 'plictisit', title: '🏛️ Ruinele Villei lui Nero', desc: 'Da, NERO. Împăratul nebun avea vilă la Anzio. Ruinele sunt la 10 min de mers. Istorie + shade + poze cool pentru Instagram.', tip: 'Go devreme, evită căldura. Sau du-te la amiază și pretinde că ești gladiator.', duration: '1-2 ore', cost: '€', intensity: '🏛️🏛️' },
  { cat: 'plictisit', title: '🎨 Vizitează Museo dello Sbarco di Anzio', desc: 'Muzeul debarcării WWII din Anzio. Istorie serioasă, dar prezentată bine. Kids might actually find it interesting (shock!).', tip: 'E mic dar dense. Perfect pentru o oră când nu știi ce să faci.', duration: '1-1.5 ore', cost: '€', intensity: '📚📚' },
  { cat: 'plictisit', title: '🐱 Cat-spotting tour', desc: 'Italia = pisici. Anzio = multe pisici. Fă un traseu prin orașul vechi și numără toate pisicile. Cine găsește cele mai multe, câștigă.', tip: 'Ia tratturi (snacks pt pisici) din pet shop. Devii erou local instant.', duration: '1-2 ore', cost: 'Gratis', intensity: '🐱🐱🐱' },
  { cat: 'plictisit', title: '🍦 Gelato crawl — degustare științifică', desc: 'Stabilești un traseu cu 4-5 gelaterii din Anzio. La fiecare: o cupă mică cu o aromă nouă. Notezi pe telefon: textură, cremozitate, wow-factor. La final: verdict oficial al grupului.', tip: 'NU sări peste pistacchio. E religie în Italia.', duration: '2-3 ore', cost: '€€', intensity: '🍦🍦🍦' },
  { cat: 'plictisit', title: '🎲 Board games pe terasă', desc: 'Adu UNO, cărți, sau orice joc de societate. Puneți-vă pe terasă cu aperol și jucați până se face seară. Simplu. Eficient. Zero effort.', tip: 'UNO distruge prietenii. Risc asumat.', duration: '2-4 ore', cost: 'Gratis', intensity: '🃏🃏' },

  // ── DOAR PENTRU NEBUNI ──
  { cat: 'nebuni', title: '🌅 Sunrise swim — 5 dimineața', desc: 'Trezire la 4:45 (da, AM), mers pe plajă în întuneric, și scufundat în mare la răsărit. Sună nebunesc? E nebunesc. Dar experiența e magică.', tip: 'Mergi cu cineva. Solo la 5 dimineața pe plajă e mai mult creepy decât romantic.', duration: '1-2 ore', cost: 'Gratis', intensity: '🌅🌅🌅' },
  { cat: 'nebuni', title: '🏃 Day trip Roma pe cont propriu fără plan', desc: 'Luați trenul/busul spre Roma. FĂRĂ PLAN. Fără Google Maps. Mergeți unde vă duce instinctul. Mâncați unde vă prinde foamea. Reveniți (probabil) seara.', tip: 'Aveți grijă la ultimo treno/bus. Sau nu — un Airbnb de urgență la Roma e și el o aventură.', duration: 'Full day', cost: '€€€', intensity: '🏛️🏛️🏛️' },
  { cat: 'nebuni', title: '🌶️ Peperoncino challenge', desc: 'Găsiți cel mai picant peperoncino din piață. Concurs: cine mănâncă fără să bea apă 60 secunde. Perdanții — și vor fi toți — plătesc gelato-ul grupului.', tip: 'Aveți lapte la îndemână. Nu, apa NU ajută. Da, o să regreți. Da, o să fie funny.', duration: '30 min', cost: '€', intensity: '🌶️🌶️🌶️🌶️' },
  { cat: 'nebuni', title: '🎭 Improvizație pe piața centrală', desc: 'Alegeți un loc public, improvizați o scenă (propunere de căsătorie falsă, negociere dramatică, reenactment istoric). Vedeți cât durează până intervine cineva.', tip: 'ATENȚIE: Italienii se bagă. 100% garantat. Și probabil participă.', duration: '1 oră', cost: 'Gratis', intensity: '🎭🎭🎭' },
  { cat: 'nebuni', title: '🏊 Cliff jumping (unde e legal)', desc: 'Între Anzio și Nettuno sunt stânci mici de pe care poți sări în mare. E adrenalină pură. Nu e pentru toți.', tip: 'Verifică adâncimea ÎNAINTE. Serios acum, nu glumim. Safety first, nebunie second.', duration: '1-2 ore', cost: 'Gratis', intensity: '💀💀💀' },

  // ── RELAXANTE ──
  { cat: 'relaxante', title: '📖 Lectură pe plajă cu picioarele în apă', desc: 'Ia o carte (sau Kindle), pune picioarele în Mediterranean Sea, și citește 3 ore fără să te gândești la nimic. Paradiso terrestre.', tip: 'Cremă solară factor 50. Soarele italian nu iartă nici pe cei mai pasionați cititori.', duration: '3-4 ore', cost: 'Gratis', intensity: '📖' },
  { cat: 'relaxante', title: '🌅 Aperitivo al tramonto', desc: 'Ora 19:00. Terasă cu vedere la mare. Un Aperol Spritz (sau Negroni, no judgment). Priveai apusul. Zici "che bella!" de 7 ori. Perfetto.', tip: 'Porto turistico di Anzio are terase cu sunset view. Ocupă masa din timp, toți vor acolo.', duration: '1-2 ore', cost: '€€', intensity: '🍹' },
  { cat: 'relaxante', title: '🧖 Zi de spa improvizat acasă', desc: 'Cumperi mască de față, sare de baie, castraveți de la piață. Puneți muzică ambient, faceți spa pe terasă. It\'s giving luxury retreat. Cost: 12 euro.', tip: 'Include bărbații. Forțat dacă e nevoie. O să le placă (dar n-or să recunoască).', duration: '2-3 ore', cost: '€', intensity: '🧖' },
  { cat: 'relaxante', title: '🎣 Pescuit contemplativ de pe dig', desc: 'Nu trebuie să prinzi nimic. Stai pe dig cu o undiță (sau fără), privești marea, gândești la viață. E meditation cu pește optional.', tip: 'Locul ideal: digul din port. Ia o birra și un panino.', duration: '2-3 ore', cost: '€', intensity: '🎣' },
  { cat: 'relaxante', title: '🌿 Passeggiata serale (plimbare de seară)', desc: 'Tradiție italiană sacră: plimbare lentă prin centru după cină. Nu mergi nicăieri specific. Mergi doar. Vorbești. Te oprești la un gelato. Perfetto.', tip: 'E il momento perfetto per pratica italiana. Salută toată lumea cu "buonasera!"', duration: '1-2 ore', cost: 'Gratis', intensity: '🚶' },

  // ── SĂ OBOSEȘTI VIZITÂND ──
  { cat: 'obosesti', title: '🏛️ Roma în o zi: Colosseum → Vatican → Fontana di Trevi', desc: 'Tren Anzio-Roma (1h), apoi peesh. Colosseum, Forum, Pantheon, Fontana di Trevi, Vatican. 20.000 pași minim. Vei muri, dar vei avea poze.', tip: 'Bilete online OBLIGATORIU pt Colosseum/Vatican. Altfel, coadă 2h sub soare.', duration: 'Full day', cost: '€€€', intensity: '🥾🥾🥾🥾' },
  { cat: 'obosesti', title: '🏰 Castel Gandolfo + Lago Albano', desc: 'La 40 min de Anzio. Reședința de vară a Papei. Lac vulcanic superb. Poți face o plimbare în jurul lacului (7 km). Vedere spectaculoasă.', tip: 'Combinabil cu Frascati (vin) sau Ariccia (porchetta). Multi-stop tour of death.', duration: 'Full day', cost: '€€', intensity: '🥾🥾🥾' },
  { cat: 'obosesti', title: '🚶 Coastal walk Anzio → Nettuno', desc: 'De-a lungul coastei, pe jos, din Anzio în Nettuno. ~5 km. Treci pe lângă plaje, stânci, bărci, și cimitirul american WWII (sobru dar impresionant).', tip: 'Du-o pe litoral, nu pe drum. E mai lung dar infinit mai frumos.', duration: '2-3 ore one way', cost: 'Gratis', intensity: '🥾🥾🥾' },
  { cat: 'obosesti', title: '🏺 Ostia Antica — Pompeii-ul de lângă Roma', desc: 'Un sit arheologic MASIV, mai puțin crowded decât Pompeii. Ruine romane incredibile. La 1.5h de Anzio cu trenul.', tip: 'Ia apă, pălărie, și pantofii cei mai comozi pe care-i ai. Nu e asfalt — e istorie sub picioare.', duration: 'Full day', cost: '€€', intensity: '🥾🥾🥾🥾' },

  // ── PENTRU COPII ──
  { cat: 'copii', title: '🏖️ Sandcastle championship', desc: 'Concurs de castele din nisip pe plajă. Echipe mixte adulți-copii. Premiu: gelato per tuttii! (tot adulții plătesc, dar shh).', tip: 'Ia găleți și forme de la un magazine pe faleze. Cost: 5 euro. Entertainment: priceless.', duration: '1-2 ore', cost: '€', intensity: '🏖️🏖️' },
  { cat: 'copii', title: '🐠 Snorkeling la Torre Astura', desc: 'Apă cristalină, pești colorați, și copiii vor crede că sunt în Finding Nemo. Ia masca + snorkel din magazine locali sau aduceți de acasă.', tip: 'Dimineața devreme = apă clară. După-amiaza = mai multă lume, mai puțini pești.', duration: '2-3 ore', cost: '€', intensity: '🐠🐠' },
  { cat: 'copii', title: '🎠 Lunapark-ul de pe faleză (vara)', desc: 'In estate, Anzio are un mic lunapark cu carusele, trambuline, și jocuri. Nu e Disneyland, dar copiii nu știu diferența. Și nici nu le pasă.', tip: 'Seara e mai viu, cu lumini și atmosferă de sagra italiană.', duration: '1-2 ore', cost: '€€', intensity: '🎡🎡' },
  { cat: 'copii', title: '🐚 Shell hunting + treasure map', desc: 'Creezi o hartă a comorii (desenată pe hârtie) cu indicii pe plajă. Copiii caută scoici speciale, pietre colorate, sticlă mată de mare. Premiul: gelato (surpriză!).', tip: 'Preparare: 10 min. Entertainment: 2 ore. ROI parental: infinit.', duration: '1-2 ore', cost: 'Gratis', intensity: '🐚🐚' },
  { cat: 'copii', title: '🎨 Desen/pictură pe terasă', desc: 'Creioane, acuarele, hârtie, și "pictați ce vedeți". Copiii pictează marea. Adulții pictează vinul. Toată lumea câștigă.', tip: 'Material: papetărie locală. Sau improvizezi cu ce găsești.', duration: '1-2 ore', cost: '€', intensity: '🎨' },

  // ── MIXT ADULȚI-COPII ──
  { cat: 'mixt', title: '🍕 Pizza night — fiecare își face pizza', desc: 'Cumpărați aluat (sau faceți), pregătiți toppings, și fiecare (copil SAU adult) își face propria pizza. Apoi votați cea mai creativity pizza. Hint: copiii câștigă mereu.', tip: 'Nutella pizza e controversială. Dar în vacanță regulile sunt suspendate.', duration: '2-3 ore', cost: '€€', intensity: '🍕🍕' },
  { cat: 'mixt', title: '🚣 Barcă cu pedale în doi', desc: 'Închiriezi pedalos de pe plajă. 1 adult + 1 copil per barcă. Race optional. Splash fight garantat. Toți se întorc udzi.', tip: 'Pedalo are și tobogan mic pe unele plaje. Copiii vor reveni x10, budget permitting.', duration: '1 oră', cost: '€€', intensity: '🚣🚣' },
  { cat: 'mixt', title: '🌊 Marea de seară — golden hour swim', desc: 'Ora 18:00-19:00, când soarele coboară. Apa e caldă, lumina e aurită, copiii sunt osteniți (dar nu recunosc). Moment magic per tutta la famiglia.', tip: 'Adu prosoape extra. Și un prosecco pentru adulți, ascuns strategic în geantă.', duration: '1-2 ore', cost: 'Gratis', intensity: '🌊🌊' },
  { cat: 'mixt', title: '🎯 Olimpiada Anzio — mini competiții', desc: 'Inventezi 5-6 probe: aruncatul cu moneda în fontană, cursa cu lingura și oul, cine face cea mai mare stropitură, ghicitul aromei de gelato legat la ochi. Categorie adulți + categorie copii.', tip: 'Creează medalii din carton + folie de aluminiu. Copiii le vor purta 3 zile non-stop.', duration: '2-3 ore', cost: '€', intensity: '🏅🏅🏅' },
  { cat: 'mixt', title: '🌙 Film night pe terasă', desc: 'Laptop/tabletă, cearșaf alb pe perete = cinema sotto le stelle. Film în italiană (cu subtitrare) sau Disney clasic. Popcorn homemade, pături, stelle.', tip: 'Sugestii: "La Vita è Bella" pt adulți, "Luca" pt copii (e setat pe coastă italiană!)', duration: '2-3 ore', cost: '€', intensity: '🎬🎬' },

  // ── TE CACI PE TINE DE RÂS ──
  { cat: 'ras', title: '🗣️ Traduceri simultane dezastroase', desc: 'O persoană (care NU știe italiană) trebuie să "traducă" pentru grup la restaurant. Trebuie să improvizeze. Chelnerul nu e în temă. Hilarity: garantată.', tip: 'Filmați reacția chelnerului. E material de WhatsApp group pt următorii 10 ani.', duration: '30 min', cost: 'Gratis', intensity: '🤣🤣🤣' },
  { cat: 'ras', title: '🎭 Mime a Day: un cuvânt pe zi INTERZIS', desc: 'Dimineața trageți la sorți un cuvânt comun (apă, plajă, mâncare, etc). Toată ziua, cine spune cuvântul — penalty! Plătește o rundă de gelato.', tip: 'Pro move: cuvântul interzis = "espresso". Vei vedea adevărata suferință.', duration: 'Full day', cost: '€ (in gelato penalties)', intensity: '😱😱😱' },
  { cat: 'ras', title: '👔 Dress code absurd pentru cină', desc: 'O seară: toți trebuie să poarte ceva absolut ridicol la restaurant. Hawaiian shirt + pălărie de paie + papuci cu șosete. Cine arată cel mai absurd = nu plătește.', tip: 'Cumperi accesoriile de la un magazin de €1. Investiție minimă, humor maxim.', duration: 'Seara', cost: '€', intensity: '🤡🤡🤡' },
  { cat: 'ras', title: '🍝 Pasta roulette cu ingrediente misterioase', desc: 'La piață, fiecare cumpără UN ingredient misterios (fără să spună ce). Seara, COMBINAȚI totul într-o singură pastă. Mâncați. Supraviețuiți. Maybe.', tip: 'Regulă de bază: nimic toxic. Tot restul e fair game. Da, inclusiv Nutella pe paste.', duration: '2-3 ore', cost: '€€', intensity: '🍝🤮🤣' },
  { cat: 'ras', title: '📱 TikTok challenge: turisti disperați', desc: 'Filmați mini-sketchuri ca "turist român la primul espresso italian", "negociere la piața de pește cu Google Translate", "cum e să comanzi in italiană inventată". Cine face flop, face 10 flotări pe plajă.', tip: 'Nu trebuie să postezi. Sau postezi. In 5 ani vei fi recunoscător că ai filmări.', duration: '1-2 ore', cost: 'Gratis', intensity: '📱📱📱' },
  { cat: 'ras', title: '🎰 Bingo di Vacanza', desc: 'Printezi (sau desenezi) cartoane de bingo cu situații tipice: "cineva a zis ragazzi", "Paul a comandat espresso #5", "copil plânge la gelato", "cineva se pierde". Primul care face linie: GELATO GRATIS.', tip: 'Fiecare zi = un carton nou. Cine câștigă 3 zile la rând = legenda vacanței.', duration: 'Full day', cost: 'Gratis', intensity: '🎰🎰🎰' },
];

const GUIDE_RANDOM_TIPS = [
  '🤌 Regula #1 in Italia: dacă gesticulezi suficient, TOATĂ lumea te înțelege.',
  '☕ Un espresso la bar costă €1. Dacă stai la masă: €2.50. Lecția de economics italiană.',
  '🍝 Pasta cu ketchup = crimă în Italia. Nu o face. Serios. Vor chema carabinierii.',
  '🌊 Marea Tireniană e ca un jacuzzi în iunie. Dar cu sare. Și pești curioși.',
  '🐱 Dacă hrănești o pisică italiană, ai un friend pe viață. Plus alte 15 pisici.',
  '🍷 "Vino della casa" = house wine. E ieftin și bun. Nu-ți trebuie sommelier.',
  '🧭 Dacă te pierzi în Italia, mergi spre mirosul de cafea. Funcționează mereu.',
  '🍦 Gelato "artigianale" = făcut de mână. "Industriale" = fait la fabrică. Diferența: enormă.',
  '😴 Riposo (siesta) e între 13:00-16:00. Magazine închise. Fă la fellow și dormi și tu.',
  '🚶 "Passeggiata" = mersul fără scop. Nu e lene. E CULTURĂ. Spune asta dacă te întreabă cineva.',
  '🐙 La piața de pește, dacă polpul (caracatița) e proaspăt, se mișcă pe taraba. Normal.',
  '💶 Bacșiș în Italia: opțional. Cover charge (coperto) e deja pe notă. Nu da tips dublu.',
  '🏖️ Spiaggia libera = plajă gratuită. Stabilimento = plajă cu umbrele & șezlonguri, contra cost.',
  '🚂 Trenul italian întârzie. Mereu. E parte din charme. Chill.',
  '🤝 Când intri într-un magazin mic, salută cu "Buongiorno!" Altfel ești maleducato (needucat).',
];

const RISK_LEVELS = [
  { level: 'LOW', color: '#22c55e', bg: 'rgba(34,197,94,0.15)', emoji: '🟢', desc: 'Situation contained' },
  { level: 'MEDIUM', color: '#eab308', bg: 'rgba(234,179,8,0.15)', emoji: '🟡', desc: 'Monitor closely' },
  { level: 'HIGH', color: '#f97316', bg: 'rgba(249,115,22,0.15)', emoji: '🟠', desc: 'Intervention recommended' },
  { level: 'CRITICAL', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', emoji: '🔴', desc: 'All hands on deck' },
  { level: 'DEFCON 1', color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '🟣', desc: 'Abandon all logic' },
];

const PREP_TIPS = [
  'Crește toleranța la espresso. Minim 5 pe zi — nu e negociabil.',
  'Exersează expresia "ancora uno, per favore" — o vei folosi des.',
  'Pregătește argumente filosofice solide pentru ora 2 noaptea.',
  'Memorează cel puțin 3 gesturi italiene autentice. YouTube ajută.',
  'Verifică dacă poți supraviețui fără WiFi timp de 4 ore consecutive.',
  'Pregătește un playlist. Obligatoriu: Adriano Celentano.',
  'Antrenează-te să dormi cu sforăit ambiental de grup.',
  'Învață să spui "il conto, per favore" fără să te panichezi.',
  'Calculează câte kilograme de mozzarella poți aduce în bagaj.',
  'Fă un curs rapid de negociere — piața de pește din Anzio te va testa.',
  'Învață diferența dintre "espresso" și "espresso doppio". Viața ta depinde de asta.',
  'Studiază harta Anzio. Apoi uită-o — vei merge oricum pe instinct.',
  'Pregătește-ți stomacul. Pasta round #3 la ora 23:00 e standard.',
  'Antrenează-te să faci poze la apus ca un profesionist. Vei face 200.',
  'Învață să spui "mamma mia" cu accent convingător.',
  'Exersează somnul pe plajă fără să te arzi. Nu există plan B.',
  'Pregătește o speech de vacanță. "Ragazzi" trebuie inclus de minim 5 ori.',
  'Verifică dacă portofelul suportă gelato zilnic. Hint: trebuie.',
  'Citește despre istoria Anzio. Bonus: poți impresiona un pescar.',
  'Antrenează-te să bei limoncello fără să faci grimase. E o artă.',
  'Pregătește pantofii de mers. Drumul "scurt" are mereu 3 km în plus.',
  'Învață 5 înjurături în italiană. Sunt esențiale în trafic.',
  'Cumpără-ți cremă solară factor 50. Soarele italian nu negociază.',
  'Fă o listă cu lucruri pe care NU le vei face în vacanță. Vei face totul de pe ea.',
  'Antrenează-te să ignori emailurile de lucru. Practica perfect pe plajă.',
];

const ITALIAN_QUIZ = [
  {
    question: 'Ce înseamnă "andiamo"?',
    options: ['Hai să mergem', 'Mi-e foame', 'Unde e plaja?', 'Nota, vă rog'],
    correct: 0,
    funFact: 'Cuvântul pe care îl vei spune de 47 de ori pe zi la Anzio.'
  },
  {
    question: 'Ce înseamnă "il conto, per favore"?',
    options: ['Unde e toaleta?', 'Mai vreau pâine', 'Nota, vă rog', 'Sunt pierdut'],
    correct: 2,
    funFact: 'Frază critică. Fără ea, rămâi la restaurant pentru totdeauna.'
  },
  {
    question: 'Cum comanzi un espresso dublu?',
    options: ['Due espresso', 'Espresso doppio', 'Espresso grande', 'Molto espresso'],
    correct: 1,
    funFact: 'Dacă ai ales "molto espresso", ai spirit — dar nu accent.'
  },
  {
    question: 'Ce înseamnă „che bella giornata"?',
    options: ['Ce fată frumoasă', 'Ce zi frumoasă', 'Ce mâncare bună', 'Ce mare frumoasă'],
    correct: 1,
    funFact: 'Vei spune asta în fiecare dintre cele 10 dimineți. Garantat.'
  },
  {
    question: 'Ce răspunzi când cineva spune „grazie"?',
    options: ['Grazie anche', 'Ciao ciao', 'Prego', 'Sì sì'],
    correct: 2,
    funFact: '"Prego" — un cuvânt, o mie de situații. Ca "deci" în română.'
  },
  {
    question: 'Ce înseamnă „mi sono perso"?',
    options: ['Am pierdut parioul', 'M-am pierdut', 'Am pierdut prosopul', 'Am pierdut busul'],
    correct: 1,
    funFact: 'Vei folosi asta chiar dacă ai Google Maps. Drumurile din Anzio au logică proprie.'
  },
  {
    question: 'Ce înseamnă "allora"?',
    options: ['Până atunci', 'Deci / Așadar', 'Am terminat', 'Ora exactă'],
    correct: 1,
    funFact: 'Cuvântul magic italian. Înseamnă totul și nimic simultan.'
  },
  {
    question: 'Cum spui "Încă un pahar de vin"?',
    options: ['Più vino grazie', 'Ancora un bicchiere di vino', 'Vino per favore', 'Uno vino grande'],
    correct: 1,
    funFact: 'Pro tip: după al treilea, chelnerul aduce direct sticla.'
  },
  {
    question: 'Ce înseamnă "basta"?',
    options: ['E minunat', 'E destul / Gata', 'E ieftin', 'E departe'],
    correct: 1,
    funFact: 'Cuvântul pe care nimeni nu-l va folosi la Anzio. Niciodată nu e "destul".'
  },
  {
    question: 'Ce gesticulație faci când spui "Ma che vuoi?"',
    options: [
      '✋ Palmă deschisă sus-jos',
      '🤌 Degete unite, mișcare repetată',
      '👋 Fluturi mâna stânga',
      '🤞 Degete încrucișate'
    ],
    correct: 1,
    funFact: 'THE gesture. Dacă nu o faci corect, te deportează instant din Italia.'
  },
  {
    question: 'Ce înseamnă "dolce far niente"?',
    options: ['Desert delicios', 'Dulcea arta de a nu face nimic', 'Noaptea dulce', 'Un tip de gelato'],
    correct: 1,
    funFact: 'Filozofia italiană supremă. Programul tău oficial la Anzio din ora 14 la 17.'
  },
  {
    question: 'Cum ceri o masă la restaurant?',
    options: ['Tavolo, per piacere!', 'Un tavolo, per favore', 'Mangiare qui!', 'Sedere prego'],
    correct: 1,
    funFact: 'Bonus: adaugă "per due/quattro/sei" ca să specifici pentru câte persoane.'
  },
  {
    question: 'Ce înseamnă "buongiorno"?',
    options: ['Bun venit', 'Bună ziua', 'Pa pa', 'Noapte bună'],
    correct: 1,
    funFact: 'Se folosește doar dimineața. După prânz treci la "buonasera" sau ești judecat.'
  },
  {
    question: 'Ce e "aperitivo"?',
    options: ['Micul dejun', 'Băutură înainte de masă', 'Desertul', 'Băutura de după masă'],
    correct: 1,
    funFact: 'Ora aperitivo (17-20) e religion. Spritz + bruschette = fericire pură.'
  },
  {
    question: 'Cum spui "E foarte cald"?',
    options: ['Fa molto caldo', 'Molto sole oggi', 'Il caldo è grande', 'Temperatura alta'],
    correct: 0,
    funFact: 'Vei repeta asta zilnic la Anzio în iunie. E 30°C. Mereu.'
  },
  {
    question: 'Ce înseamnă "la dolce vita"?',
    options: ['Viața dulce / bună', 'Desertul vieții', 'O revistă', 'Un film italian'],
    correct: 0,
    funFact: 'Filmul lui Fellini din 1960, dar la Anzio e lifestyle, nu ficțiune.'
  },
  {
    question: 'Cum comanzi o apă minerală?',
    options: ['Acqua minerale, per favore', 'Agua fresca', 'Aqua mia', 'Bere acqua'],
    correct: 0,
    funFact: 'IMPORTANT: "naturale" = fără bule, "frizzante" = cu bule. Greșești și bei 1L de bule.'
  },
  {
    question: 'Ce înseamnă "magari"?',
    options: ['Niciodată', 'Poate / Sper / M-ar bucura', 'Sigur', 'Nu mersi'],
    correct: 1,
    funFact: 'Echivalentul italian al visării. "Magari!" = "Îmi doresc din tot sufletul!"'
  },
  {
    question: 'Ce e un "cornetto" în Italia?',
    options: ['O pălărie', 'Un croissant italian', 'O înghețată', 'Un instrument muzical'],
    correct: 1,
    funFact: 'NU e croissant. Italenii se supără dacă zici asta. E cornetto. CORNETTO.'
  },
  {
    question: 'Ce înseamnă "in bocca al lupo"?',
    options: ['La gura lupului / Baftă!', 'Lupul mănâncă', 'Un restaurant', 'A face o prostie'],
    correct: 0,
    funFact: 'Echivalentul lui "Break a leg!" Răspunsul corect: "Crepi il lupo!" (Să moară lupul!)'
  },
  {
    question: 'Cum spui "Cât costă?"?',
    options: ['Costo questo?', 'Quanto costa?', 'Il prezzo?', 'Costa molto?'],
    correct: 1,
    funFact: 'Prima frază după ce intri în orice magazin. A doua: "Troppo caro!" (Prea scump!)'
  },
  {
    question: 'Ce înseamnă "passeggiata"?',
    options: ['O plimbare de seară', 'Paste cu sos', 'Un dans', 'Un tip de pantofi'],
    correct: 0,
    funFact: 'Tradiția sacră italiană: plimbare leneșă seara pe corso. Obligatorie după cină.'
  },
  {
    question: 'Ce e "il primo" la un restaurant italian?',
    options: ['Primul venit', 'Primul fel — de obicei paste sau supă', 'Cel mai bun vin', 'Aperitivul'],
    correct: 1,
    funFact: 'Structura mesei: antipasto → primo → secondo → contorno → dolce. Da, toate sunt obligatorii.'
  },
  {
    question: 'Ce înseamnă "dai"?',
    options: ['Dă-mi', 'Hai / Îndrăznește', 'Da asta', 'Ziua'],
    correct: 1,
    funFact: '"Dai!" e ca un "Hai!" românesc dar cu 200% mai multă gesticulare.'
  },
  {
    question: 'Cum spui "Mi-e foame"?',
    options: ['Ho fame', 'Sono fame', 'Mia fame', 'Fame grande'],
    correct: 0,
    funFact: 'Starea ta permanentă la Anzio. N-ai cum să scapi de miros de paste.'
  },
  {
    question: 'Ce înseamnă "va bene"?',
    options: ['E frumos', 'E OK / Bine', 'Drum bun', 'Au plecat'],
    correct: 1,
    funFact: 'Cel mai versatil răspuns italian. Funcționează în 99% din situații.'
  },
  {
    question: 'Ce e "limoncello"?',
    options: ['Un parfum', 'Un lichior de lămâie', 'O limonadă', 'O floare italiană'],
    correct: 1,
    funFact: 'Licoarea magică post-cină. Atenție: pare nevinovată, lovește ca un TIR.'
  },
  {
    question: 'Ce înseamnă "che ora è?"',
    options: ['Ce orar ai?', 'Cât e ceasul?', 'Ce vreme e?', 'Ce ora de cină?'],
    correct: 1,
    funFact: 'La Anzio, ora nu contează. Dar e util să știi când se închide barul.'
  },
  {
    question: 'Cum spui "Nu vorbesc italiană"?',
    options: ['No parlo italiano', 'Non parlo italiano', 'Non parlare italiano', 'Italiano non è'],
    correct: 1,
    funFact: 'Ironia: vei zice asta în italiană perfectă. Chelnerul tot nu te crede.'
  },
  {
    question: 'Ce înseamnă "mamma mia"?',
    options: ['Un restaurant', 'Mama mea! / Exclamație de uimire', 'Un musical', 'Un tip de paste'],
    correct: 1,
    funFact: 'Da, italienii chiar spun asta. Neironic. De 50 de ori pe zi.'
  },
  {
    question: 'Ce e "coperto" pe nota de plată?',
    options: ['Bacșișul', 'Taxa de acoperire (tacâm + pâine)', 'O greșeală', 'Taxa de serviciu'],
    correct: 1,
    funFact: '€1-3 per persoană pentru tacâm și pâine. Nu e opțional. Nu negocia.'
  },
  {
    question: 'Ce înseamnă "mannaggia"?',
    options: ['Manager', 'Expresie de frustrare / La naiba!', 'Mâncare de dimineață', 'Un gest'],
    correct: 1,
    funFact: '"Mannaggia!" e varianta italiană blândă de a înjura. Foarte util în trafic.'
  },
  {
    question: 'Ce e "spiaggia"?',
    options: ['Un tip de paste', 'Plaja', 'O piață', 'O stradă'],
    correct: 1,
    funFact: 'Spiaggia libera = plajă gratuită. Spiaggia attrezzata = plajă cu șezlonguri (€15+).'
  },
  {
    question: 'Ce înseamnă "piano piano"?',
    options: ['Un instrument muzical', 'Încet, încet / Ușurel', 'Foarte sus', 'Mai multe piane'],
    correct: 1,
    funFact: 'Filozofia italiană de viață condensată în 2 cuvinte. Nu te grăbi niciodată.'
  },
  {
    question: 'Cum ceri nota la bar?',
    options: ['Pago io!', 'Il conto!', 'Finito!', 'Basta!'],
    correct: 1,
    funFact: 'La bar de obicei plătești la casă (cassa) înainte. Sistem diferit față de restaurant.'
  },
  // === HARDER QUESTIONS — Cultural Depth & Adult Humor ===
  {
    question: 'Ce e absolut INTERZIS să pui pe o pizza în Italia?',
    options: ['Mozzarella de bivoliță', 'Ananas', 'Rucola', 'Nduja'],
    correct: 1,
    funFact: 'Ananas pe pizza = crimă culinară cu premeditare. Un italian te va privi ca și cum i-ai insultat mama, bunica și toată linia genealogică.'
  },
  {
    question: 'Ce înseamnă gestul cu mâna "a carciofo" (degetele unite, mișcare sus-jos)?',
    options: ['Te rog frumos', 'Ma che vuoi?! — Ce vrei?!', 'Mâncarea e bună', 'Mai vino odată'],
    correct: 1,
    funFact: 'Cel mai italian gest din univers. Poate exprima frustrare, nedumerire, furie, admirație — depinde de context. Multiuso, come il duct tape.'
  },
  {
    question: 'Ce faci dacă un italian te invită la cină și spune "Porta niente"?',
    options: ['Nu duci nimic, respecti instrucțiunea', 'Duci o sticlă de vin sau un desert OBLIGATORIU', 'Trimiți bani pe Revolut', 'Comanzi o pizza separată'],
    correct: 1,
    funFact: '"Porta niente" e un test social. Dacă te prezinți cu mâna goală, ești clasificat barbaro per l\'eternità. Always bring wine.'
  },
  {
    question: 'Ce e un "digestivo" și când se bea?',
    options: ['Un suc de fructe, la micul dejun', 'Un medicament pentru stomac', 'Un lichior tare, DUPĂ masă pentru digestie', 'O apă minerală specială'],
    correct: 2,
    funFact: 'Amaro, grappa, limoncello — toate cad în categoria "digestivo". Teoria: te ajută la digestie. Practica: al 4-lea te face să uiți că ai mâncat.'
  },
  {
    question: 'Ce e "la passeggiata" și de ce e sacră?',
    options: ['O rețetă de paste', 'O plimbare de seară — ritual social italian', 'O rugăciune de dimineață', 'Un tip de dans regional'],
    correct: 1,
    funFact: 'Seara, italienii se îmbracă elegant și se plimbă prin centru fără destinație. E networking, dating, gossip și fitness — totul deghizat în mers pe jos.'
  },
  {
    question: 'Ce crezi că înseamnă "magari" (magari!)?',
    options: ['Măgar', 'Magician', 'Ah, dacă ar fi! / Sper!', 'Magazin'],
    correct: 2,
    funFact: 'False friend alert! "Magari" NU înseamnă măgar (asino). Înseamnă "Sper!", "Dacă ar fi!", "Mi-ar plăcea!". "Magari vinciamo!" = Sper să câștigăm!'
  },
  {
    question: 'De ce nu comanzi NICIODATĂ cappuccino după ora 11?',
    options: ['E prea scump după 11', 'Laptele se strică pe căldură', 'Italienii consideră laptele incompatibil cu mâncarea', 'Mașina de cappuccino se oprește la 11'],
    correct: 2,
    funFact: 'Cappuccino = mic dejun. Punct. A comanda cappuccino la prânz e ca și cum ai cere iaurt la friptura de seară. Chelnerul te va servi, dar te va judeca.'
  },
  {
    question: 'Ce înseamnă "fare la scarpetta"?',
    options: ['A face pantofi', 'A fugi repede', 'A șterge sosul din farfurie cu pâine', 'A face cumpărături de încălțăminte'],
    correct: 2,
    funFact: 'Literalmente "a face pantofiorul" = a lua pâine și a curăța farfuria de sos. La restaurant elegant = riscant. Acasă la nonna = obligatoriu.'
  },
  {
    question: 'Ce e "il cafè sospeso" — cafeaua suspendată?',
    options: ['O cafea care plutește', 'Plătești 2 cafele, una pentru un străin care nu-și permite', 'O cafea cu gheață suspendată', 'O cafea foarte tare'],
    correct: 1,
    funFact: 'Tradiție napolitană nobilă: plătești o cafea în avans pentru cineva necunoscut care o va cere. Solidaritate în formă de espresso. Che bello!'
  },
  {
    question: 'Ce faci când un italian spune "ci vediamo"?',
    options: ['Verifici dacă te vede bine', 'Răspunzi cu "ci vediamo!" — e un "ne vedem!" relaxat', 'Îl întrebi când exact', 'Pleci imediat'],
    correct: 1,
    funFact: '"Ci vediamo" = "Ne vedem" fără vreo intenție reală de a stabili data. E Italian pentru "cool, bye". Nu pune follow-up questions.'
  },
  {
    question: 'Ce e "aperitivo" și de ce e important?',
    options: ['Mic dejun italian', 'Un cocktail înainte de masă cu snackuri incluse', 'Desert tradițional', 'Un tip de paste rapide'],
    correct: 1,
    funFact: 'Aperitivo (17:00-20:00): plătești €8-12 pe un spritz și primești un bufet întreg de snackuri. Unii fac din asta cina. Se numește "apericena" și e un hack italian legendary.'
  },
  {
    question: 'Ce înseamnă dacă un italian îți spune "sei in gamba"?',
    options: ['Ai picioare frumoase', 'Ești deștept/capabil — un compliment', 'Ești pe drum', 'Ai probleme la picioare'],
    correct: 1,
    funFact: '"In gamba" = literally "pe picior" dar înseamnă "ești tare, ești capabil". Dacă un italian îți zice asta, ai trecut testul. Bravo, sei arrivato!'
  },
];

// Quiz uses random 10 questions each session
let quizQuestions = [];


const PARTY_GAMES = [
  {
    id: 'mafia',
    emoji: '🔫',
    name: 'Mafia di Anzio',
    subtitle: 'Trădare, paranoia și limoncello',
    players: '7-17',
    time: '30-60 min',
    difficulty: '⭐⭐⭐',
    description: 'Il gioco di società più drammatico. Mafioții (contrabandiștii de limoncello) acționează noaptea. Ziua, civilii dezbat, acuză, mint. Nimeni nu e safe. Trust nobody — nici pe soț/soție.',
    rules: [
      'Moderatorul (nu joacă) împarte cartonașe: 2-3 Mafioți, 1 Doctor (Nonna cu remedii), 1 Detectiv (Carabiniere), restul Civili',
      '🌙 NOTTE: toți închid ochii. Mafioții deschid ochii și aleg o victimă (gesturi). Doctorul alege pe cine salvează. Detectivul verifică un suspect.',
      '☀️ GIORNO: moderatorul anunță cine "a dispărut". Toți dezbat. Se votează o eliminare. Eliminatul își arată cartonașul.',
      'Mafioții câștigă când ajung = cu civilii. Civilii câștigă când elimină toți mafioții.',
      '🎭 REGULA DE AUR: Mafioții mint. Civilii suspectează. Doctorul salvează random. Detectivul nu are poder dacă nu convinge grupul. It\'s pure teatro.',
    ],
    words: [],
    variant: '🍋 Tema Anzio: Mafioții = "contrabandiștii de limoncello". Detectivul = "Maresciallo dei Carabinieri". Doctorul = "La Nonna con le erbe magiche". Locația: portul din Anzio, ora 3 dimineața.'
  },
  {
    id: 'truth-or-dare',
    emoji: '🔥',
    name: 'Verità o Penitenza',
    subtitle: 'Secrets & challenges, Italian style',
    players: '5-17',
    time: '30-90 min',
    difficulty: '⭐⭐',
    description: 'Clasicul etern, dar pe terasă la Anzio cu un pahar de vin în mână. Alegi: răspunzi sincer la o întrebare care te face să regreti că ai venit, sau faci un dare care te face să regreti și mai mult. No middle ground, nessuna pietà.',
    rules: [
      'Pe rând, fiecare alege: VERITÀ (adevăr) sau PENITENZA (provocare)',
      'VERITÀ: grupul pune întrebarea. Trebuie să răspunzi 100% sincer. Dacă refuzi → 2 dare-uri consecutive + "codardo!" din cor',
      'PENITENZA: grupul decide dare-ul. Trebuie executat. Dacă refuzi → bei un shot + altul mai rău',
      'Nu poți alege same option de 3 ori la rând. After 3 truths, next e mandatory dare.',
      '🤫 REGULA SUPREMĂ: Ce se întâmplă la Anzio rămâne la Anzio. Che succede ad Anzio, resta ad Anzio.',
    ],
    words: [],
    truths: [
      'Arată ultimele 3 persoane căutate pe Instagram. Explică-te.',
      'Care e cea mai mare sumă de bani pe care ai cheltuit-o pe ceva complet inutil? Și de ce nu regreți.',
      'Dacă ar trebui să fii blocat pe o insulă cu o singură persoană din grupul ăsta, cu cine — și cu cine SIGUR nu?',
      'Care e cel mai penibil mesaj pe care l-ai trimis din greșeală? Screenshot or it didn\'t happen.',
      'Spune o minciună pe care ai spus-o în vacanța asta. DA, deja ai mințit ceva.',
      'Ce gândești de fapt când cineva zice "hai la altă excursie"?',
      'Cine din grup crezi că ar supraviețui cel MAI PUȚIN într-un film horror italian? De ce?',
      'Care e cel mai suspect Google search al tău din ultimul an?',
      'Dacă ar trebui să faci un roast de 30 secunde cuiva din grup, pe cine ai alege și ce ai zice?',
      'Ce ai refuzat să faci în vacanța asta dar ai vrut de fapt să faci? Be honest.',
      'Care e cel mai mare red flag pe care l-ai ignorat la cineva? Fără nume... sau cu, dacă vrei.',
      'Dacă ai fi personaj într-un reality show, ce tip ai fi: villain, comic relief, sau drama queen?',
      'Ce ai fura din frigidul altcuiva din grup fără să clipești?',
      'Care a fost cea mai proastă idee pe care ai avut-o vreodată la o petrecere?',
      'Dacă ar trebui să ștergi O SINGURĂ poză de pe telefonul tău chiar acum, care ar fi? Arată în jur.',
      'Care e cel mai embarrassing song din playlist-ul tău? Play it. ACUM.',
      'Ce „mic secret" crezi că știe toată lumea deja?',
      'Dacă ai fi fost italian/ă, ce stereotip ai fi fost 100%?',
      'Care e cea mai mare minciună „albă" pe care o spui regulat?',
      'Spune un lucru pe care nu l-ai spus niciodată cuiva de aici. Go.',
      'Ce lucru ai face imediat dacă nu ar exista consecințe? Onestamente.',
      'Ce faci când crezi că nimeni nu te vede? (Da, inclusiv în vacanță)',
      'Care e cel mai prost obicei al tău pe care încerci să-l ascunzi?',
      'Dacă ar trebui să alegi: fiecare păcat capital te descrie un pic? Care e al tău principal?',
      'Ce celebrity crush ai pe care te rusinezi să-l/o recunoști?',
      'Ce gândești PRIMA DATĂ când te trezești dimineața?',
      'Care e cea mai scumpă greșeală din viața ta? Și ai repetat-o?',
      'Dacă viața ta ar fi un film italian, ce gen ar fi: comedie, dramă sau horror?',
      'Ce ai „împrumutat" și n-ai mai dat înapoi niciodată?',
      'Cine din grup crezi că are cel mai mare ego? Argumentează.',
      'Care e cel mai anapoda cadou pe care l-ai primit vreodată?',
      'Ce lucru faci în secret care te-ar face legendă dacă s-ar afla?',
      'Dacă ai putea citi mintea UNEI persoane din grup pentru 10 secunde, pe cine ai alege?',
      'Care e cel mai ciudat lucru din geanta/bagajul tău ACUM?',
      'Spune ceva ce crezi despre Italia dar ți-e teamă că sună ignorant.',
      'Ce ți-ai cumpăra dacă ai câștiga 1 milion de euro MÂINE, primul lucru?',
      'Care e obsesia ta secretă legată de mâncare?',
      'Ce faci când ești nervos/ă dar nu vrei să recunoști?',
      'Dacă ar trebui să renunți la social media sau la cafea, ce alegi?',
      'Care e cel mai lung timp în care ai stat fără să vorbești cu nimeni? De ce?',
      'Ce lucru ai învățat în vacanța asta despre tine?',
      'Dacă ai fi un tip de paste, care ai fi și de ce?',
      'Care e cel mai nostalgic lucru pe care-l simți ACUM?',
      'Spune un compliment sincer cuiva din grup la care n-ai mai spus niciodată.',
      'Care e cea mai mare diferență între cum te vezi tu și cum te văd alții?',
    ],
    dares: [
      'Sună o persoană random din contacte și spune-i "Sunt la Anzio și m-am gândit la tine" — fără context. Pune pe speaker.',
      'Ieși pe terasă/balcon și strigă "IO AMO ANZIO!" cât poți de tare. Vecinii trebuie să audă.',
      'Fă un TikTok de 15 secunde în care explici în "italiană inventată" ce ai mâncat azi. Postează-l.',
      'Mimează o scenă romantică cu cel mai apropriat obiect din cameră. 30 secunde. Commitment total.',
      'Du-te la cel mai apropiat vecin/persoană necunoscută și cere-i rețeta pentru "la pasta perfetta". Filmează.',
      'Dansează "Tarantella" solo timp de 45 secunde. Nu se acceptă timiditate. FULL COMMITMENT.',
      'Trimite un voice note cuiva de acasă în care cânți "O Sole Mio" la sânge. Speaker on.',
      'Fă 15 genuflexiuni pe plajă/terasă ACUM, count them out loud in Italian. UNO, DUE, TRE...',
      'Lasă pe altcineva din grup să posteze ce vrea pe story-ul tău. Ti assumi tutto.',
      'Convinge un italian random să facă un selfie cu tine. Must look natural. Ai 3 minute.',
      'Imită cel mai bine un alt membru al grupului timp de 30 sec. Restul ghicesc.',
      'Fă 10 sărituri pe plajă strigând un cuvânt italian diferit la fiecare.',
      'Compune o poezie de 4 versuri despre Anzio. Ai 60 secunde. Recit-o dramatic.',
      'Povestește o glumă DOAR prin gesturi — zero cuvinte. Ai 1 minut.',
      'Fă o declarație de dragoste unui obiect aleator din cameră (o lampă, o farfurie, orice). Cu patos italian.',
      'Mergi la recepție/bar și comandă ceva în cea mai proastă italiană posibilă. Filmează reacția.',
      'Fă un flashmob de 1 persoană pe plajă pe o melodie italiană. 30 secunde minim.',
      'Trimite unui prieten de acasă un mesaj dramatic: „Totul s-a schimbat la Anzio. Sună-mă urgent." Pune pe speaker.',
      'Fă o reclamă improvizată de 20 secunde pentru „Limoncello di Anzio". Vinde-l ca și cum viața ta depinde de asta.',
      'Dă un speech motivational de 30 secunde despre „Importanța plajei în dezvoltarea personală".',
      'Convinge grupul că tu ai inventat un cuvânt italian. Trebuie să fie plauzibil. 1 minut.',
      'Postează pe social media: „Am avut o revelație spirituală la Anzio" fără alt context.',
      'Fă 5 complimente consecutive la 5 persoane din grup, fiecare într-o limbă diferită (RO, IT, EN, FR, spaniolă inventată).',
      'Improvizează un dialog telefonic cu „mama" în care explici că te muți la Anzio permanent. Volume maxim.',
      'Mimează un animal marin timp de 20 secunde. Grupul ghicește.',
      'Cere unui chelner/barman să te învețe un cuvânt italian. Folosește-l în 3 propoziții pe loc.',
      'Fă un review dramatic al prânzului de azi ca un food critic pretențios. Minimum 30 secunde.',
      'Dansează salsa cu un mop, scaun sau altă „parteneră" improvizată. 30 secunde, cu dedicație totală.',
      'Du-te afară și fă yoga pose timp de 30 secunde într-un loc public. Ignore the stares.',
      'Inventează și cântă un jingle pentru „Operazione Anzio" — chorus catchy obligatoriu.',
      'Fă o imitație de Pavarotti (nu contează cât de rău) cântând „Happy Birthday" cuiva din grup.',
      'Spune „Buongiorno" la 5 oameni diferiți în 2 minute. Fiecare trebuie să răspundă.',
      'Fă un mini stand-up comedy de 1 minut despre viața la Anzio. Must get at least 1 laugh.',
      'Scrie pe nisip (sau pe hârtie) un mesaj secret pentru grup. Pozează-l artistic.',
      'Fă un handstand (sau încearcă) pe plajă. Efortul contează mai mult decât succesul.',
      'Mimează o reclamă TV italiană clasică. Gestică exagerată obligatorie.',
      'Du-te și întreabă un necunoscut „Scusi, dov\'è il Colosseo?" cu fața cea mai serioasă. La Anzio.',
      'Fă un compliment elaborat, în italiană improvizată, persoanei din stânga ta.',
      'Aleargă până la mare și înapoi (sau până la ușă) strigând „ANDIAMO!" Cronometrează-te.',
      'Pune-ți prosopul ca togă romană și ține un discurs de senator. 30 secunde minim.',
      'Fă o fotografie „turistică" cât mai cringe posibil și pune-o ca profil pic 24 ore.',
      'Fă o serenată improvizată (fals e OK) cuiva din grup. Genunchiul jos obligatoriu.',
      'Recitează „To be or not to be" dar înlocuiește fiecare substantiv cu „gelato".',
      'Fă un accent italian timp de 5 minute întregi de conversație normală. Fără să te oprești.',
      'Mimează cum arată dimineața cuiva din grup (fără să spui cine). Restul ghicesc.',
    ],
    variant: '🍷 Versiunea After-Midnight: după ora 12, toate dare-urile se dublează și toate truth-urile permit follow-up questions. Buon divertimento.'
  },
  {
    id: 'taboo',
    emoji: '🚫',
    name: 'Taboo Trilingue',
    subtitle: 'Explică fără cuvintele interzise — in tre lingue',
    players: '6-16',
    time: '25-40 min',
    difficulty: '⭐⭐',
    description: 'Ca Alias, dar cu 5 cuvinte INTERZISE care te sabotează sistematic. Creierul se scurtcircuitează, începi să vorbești în tongues, și inevitabil zici exact cuvântul interzis. La Anzio, se joacă trilingv — RO, IT, EN.',
    rules: [
      '2 echipe. Un jucător explică, ceilalți ghicesc. Un adversar stă lângă el cu cardul — "buzzer" dacă zice cuvânt interzis.',
      'Cardul are cuvântul principal + 5 interzise (RO-IT-EN). Dacă zici ORICARE din ele în ORICE limbă: -1 punct + huiduieli publice.',
      '60 de secunde pe tură. Câte cuvinte reușești? Target pro: 5+. Target normal: nu plângi.',
      'NU poți gesticula, NU poți arăta obiecte, NU poți face rime directe sau spune "rimează cu..."',
      '🧠 Permise: sinonime creative, antonime, contexte, definiții, asocieri libere. Limbajul corporal = ZERO.',
    ],
    words: [],
    tabooCards: [
      { word: 'Plajă / Spiaggia', forbidden: ['mare', 'nisip', 'sand', 'sea', 'soare', 'sun', 'prosop', 'apă', 'acqua', 'beach'] },
      { word: 'Espresso / Cafea', forbidden: ['coffee', 'bar', 'ceașcă', 'cup', 'tazza', 'Italia', 'dimineață', 'morning', 'mattina', 'bea'] },
      { word: 'Gelato', forbidden: ['înghețată', 'ice cream', 'rece', 'cold', 'freddo', 'dulce', 'sweet', 'cornet', 'vară', 'estate'] },
      { word: 'Colosseum', forbidden: ['Roma', 'gladiator', 'ruină', 'ruin', 'antic', 'amfiteatru', 'amphitheatre', 'anfiteatro', 'luptă', 'fight'] },
      { word: 'Pasta / Spaghetti', forbidden: ['carbonara', 'Italia', 'sos', 'sauce', 'sugo', 'mâncare', 'food', 'cibo', 'farfurie', 'plate'] },
      { word: 'Apus / Tramonto', forbidden: ['soare', 'sun', 'sole', 'seară', 'evening', 'sera', 'cer', 'sky', 'cielo', 'roșu'] },
      { word: 'Vacanță / Vacanza', forbidden: ['concediu', 'holiday', 'plajă', 'beach', 'liber', 'free', 'călătorie', 'travel', 'viaggio', 'relaxare'] },
      { word: 'Vin / Vino / Wine', forbidden: ['roșu', 'red', 'rosso', 'alb', 'white', 'bianco', 'strugure', 'grape', 'uva', 'bea'] },
      { word: 'Familia / Famiglia', forbidden: ['mamă', 'mum', 'mamma', 'tata', 'dad', 'papà', 'copii', 'kids', 'bambini', 'frate'] },
      { word: 'Limba Italiană', forbidden: ['Italia', 'vorbesc', 'speak', 'parlare', 'cuvinte', 'words', 'parole', 'limbă', 'language', 'lingua'] },
      { word: 'Pizza', forbidden: ['Italia', 'mozzarella', 'sos', 'roșii', 'cuptor', 'oven', 'forno', 'felii', 'slice', 'Napoli'] },
      { word: 'Fotbal / Calcio', forbidden: ['minge', 'ball', 'palla', 'gol', 'goal', 'echipă', 'team', 'squadra', 'joc', 'game'] },
      { word: 'Amor / Amore', forbidden: ['inimă', 'heart', 'cuore', 'dragoste', 'love', 'cuplu', 'sărut', 'kiss', 'bacio', 'romantic'] },
      { word: 'Muzică / Musica', forbidden: ['cântec', 'song', 'canzone', 'instrument', 'ascult', 'listen', 'ascoltare', 'ritm', 'melodie', 'dans'] },
      { word: 'Masină / Macchina', forbidden: ['conduc', 'drive', 'guidare', 'motor', 'volan', 'roți', 'wheels', 'ruote', 'drum', 'strada'] },
      { word: 'Pisicuță / Gattino', forbidden: ['animale', 'animal', 'pet', 'blană', 'miau', 'cute', 'cățel', 'mic', 'piccolo', 'paws'] },
      { word: 'Selfie', forbidden: ['poză', 'foto', 'photo', 'telefon', 'phone', 'cameră', 'camera', 'Instagram', 'față', 'face'] },
      { word: 'Vespa / Scooter', forbidden: ['motor', 'roți', 'Italia', 'conduc', 'ride', 'strada', 'street', 'casca', 'helmet', 'casco'] },
      { word: 'Limoncello', forbidden: ['lămâie', 'lemon', 'limone', 'alcool', 'licior', 'Amalfi', 'dulce', 'sweet', 'shot', 'bea'] },
      { word: 'Gondolă / Gondola', forbidden: ['Veneția', 'Venice', 'Venezia', 'apă', 'water', 'canal', 'barcă', 'boat', 'romantic', 'romantic'] },
      { word: 'Romeo & Julieta', forbidden: ['Shakespeare', 'Verona', 'balcon', 'dragoste', 'love', 'amore', 'moarte', 'death', 'tragică', 'familie'] },
      { word: 'Pavarotti', forbidden: ['opera', 'cântă', 'sing', 'cantare', 'tenor', 'muzică', 'music', 'Italia', 'voce', 'famous'] },
      { word: 'Tiramisu', forbidden: ['cafea', 'coffee', 'caffè', 'mascarpone', 'desert', 'dessert', 'dolce', 'dulce', 'sweet', 'cacao'] },
      { word: 'Bronzare / Abbronzatura', forbidden: ['soare', 'sun', 'sole', 'plajă', 'beach', 'cremă', 'SPF', 'piele', 'skin', 'brown'] },
      { word: 'Vatican', forbidden: ['Papa', 'Pope', 'biserică', 'church', 'chiesa', 'Roma', 'sfânt', 'saint', 'santo', 'religie'] },
      { word: 'Ferrari', forbidden: ['mașină', 'car', 'macchina', 'roșu', 'red', 'rosso', 'rapid', 'fast', 'veloce', 'Italia'] },
      { word: 'Pinocchio', forbidden: ['nas', 'nose', 'naso', 'minciună', 'lie', 'bugia', 'lemn', 'wood', 'legno', 'poveste'] },
      { word: 'Michelangelo', forbidden: ['artist', 'sculptor', 'pictură', 'painting', 'pittura', 'capelă', 'Sistina', 'David', 'geniu', 'Roma'] },
      { word: 'Focaccia', forbidden: ['pâine', 'bread', 'pane', 'ulei', 'oil', 'olio', 'cuptor', 'oven', 'sare', 'rozmarin'] },
      { word: 'Piazza', forbidden: ['piață', 'square', 'centru', 'center', 'centro', 'fântână', 'fountain', 'fontana', 'oraș', 'plimbare'] },
      { word: 'Gladiator (filmul)', forbidden: ['Russell Crowe', 'Roma', 'luptă', 'fight', 'arenă', 'arena', 'sclav', 'slave', 'împărat', 'Colosseum'] },
      { word: 'Cappuccino', forbidden: ['cafea', 'coffee', 'caffè', 'lapte', 'milk', 'latte', 'spumă', 'foam', 'dimineață', 'morning'] },
      { word: 'Mafie / Mafia', forbidden: ['crimă', 'crime', 'Sicilia', 'boss', 'film', 'Godfather', 'corupție', 'putere', 'power', 'Italia'] },
      { word: 'Prosecco', forbidden: ['vin', 'wine', 'vino', 'bule', 'bubbles', 'spumant', 'toast', 'bea', 'drink', 'bere'] },
      { word: 'Parmigiano', forbidden: ['brânză', 'cheese', 'formaggio', 'Parma', 'Italia', 'ras', 'grate', 'pasta', 'vechi', 'maturat'] },
      { word: 'Porumbel / Piccione', forbidden: ['pasăre', 'bird', 'uccello', 'zbor', 'fly', 'volare', 'piață', 'pene', 'mâncare', 'Roma'] },
      { word: 'Leonardo da Vinci', forbidden: ['Mona Lisa', 'geniu', 'artist', 'inventator', 'pictură', 'painting', 'Italia', 'Rennaștere', 'zbor', 'știință'] },
      { word: 'Bruschetta', forbidden: ['pâine', 'bread', 'pane', 'roșii', 'tomato', 'pomodoro', 'usturoi', 'garlic', 'aglio', 'apéritif'] },
      { word: 'Colțul telefonului', forbidden: ['telefon', 'phone', 'ecran', 'screen', 'schermo', 'WhatsApp', 'mesaj', 'call', 'apel', 'notificări'] },
      { word: 'Aeroporto / Aeroport', forbidden: ['avion', 'plane', 'aereo', 'zbor', 'flight', 'volo', 'bagaj', 'luggage', 'bilet', 'terminal'] },
      { word: 'Pantofii / Scarpe', forbidden: ['picior', 'foot', 'piede', 'merg', 'walk', 'camminare', 'talpă', 'sole', 'mărime', 'size'] },
      { word: 'Ochelari de soare', forbidden: ['soare', 'sun', 'sole', 'ochi', 'eye', 'occhio', 'lentilă', 'lens', 'protecție', 'umbră'] },
      { word: 'Carte / Libro', forbidden: ['citesc', 'read', 'leggere', 'pagini', 'page', 'pagina', 'autor', 'author', 'autore', 'poveste'] },
      { word: 'Noapte / Notte', forbidden: ['întuneric', 'dark', 'buio', 'lună', 'moon', 'luna', 'somn', 'sleep', 'dormire', 'stele'] },
      { word: 'Risotto', forbidden: ['orez', 'rice', 'riso', 'Italia', 'unt', 'butter', 'burro', 'parmezan', 'brânză', 'mâncare'] },
    ],
    variant: '🤯 INFERNO MODE: adaugă +3 cuvinte interzise per card (le alège adversarul pe loc). Survival rate: 12%. Enjoy.'
  },
  {
    id: 'seria-21',
    emoji: '🃏',
    name: '21 cu Reguli Cumulate',
    subtitle: 'Numără, inventează, uită, o ia de la capăt',
    players: '5-17',
    time: '15-30 min',
    difficulty: '⭐⭐',
    description: 'Numărați în cerc de la 1 la 21. Cine zice 21 inventează o regulă nouă care se aplică de acum înainte. "7 devine SPLASH." "Pe 13 te ridici." "15 se zice în italiană." La runda 5, nimeni nu mai știe nimic. El caos totale.',
    rules: [
      'Stați în cerc. Pe rând, fiecare spune 1, 2, sau maxim 3 numere consecutive.',
      'Cine ajunge la 21 NU pierde — el/ea CREEAZĂ o regulă nouă (ex: "în loc de 5, faci un clap")',
      'Regulile se ACUMULEAZĂ. La runda 4, vei avea 4 reguli active simultan. Good luck.',
      'Dacă greșești o regulă (sau uiți), se REIA de la 1. Regulile rămân.',
      '🧠 Reguli populare: "7 → un gest", "multipli de 3 → zici în italiană", "pe 11 → schimbi direcția", "pe 15 → toți bat din palme"',
    ],
    words: [],
    variant: '🍷 Varianta Terasa: regulile noi TREBUIE să includă un element italian — gest, cuvânt, expresie. "Pe 9, zici MAMMA MIA." "Pe 14, faci gestul 🤌 și zici CHE CAZZO."'
  },
  {
    id: 'master-quiz',
    emoji: '🧠',
    name: 'Anzio Master Quiz',
    subtitle: 'Cine știe cel mai mult despre noi?',
    players: '5-17',
    time: '20-40 min',
    difficulty: '⭐',
    description: 'Quiz despre grupul nostru, Italia, Anzio, și cunoștințe generale inutile dar satisfăcătoare. Întrebări gen "Cine a comandat cel mai mult vin?", "Care e populația Anzio?", "Ce înseamnă \'boh\'?" — cine știe cel mai mult, câștigă tot respectul, nessun premio.',
    rules: [
      'Un quiz-master citește întrebări. Fiecare scrie răspunsul pe telefon/hârtie.',
      'Se dezvăluie simultan. Corect = 1 punct. Cel mai rapid răspuns corect = bonus.',
      'Categorii: 🇮🇹 Italia & Anzio, 👥 Grupul nostru, 🍝 Food & Drink, 🌍 Cultură generală, 🤪 Random',
      'La egalitate: sudden death — prima persoană care răspunde corect la o întrebare bonus.',
      'Quiz-master-ul NU participă (dar judecă). Se schimbă quiz-master la fiecare rundă.',
    ],
    words: [
      'Care e populația Anzio?', 'Ce împărat roman avea vilă la Anzio?', 'Ce înseamnă "boh"?',
      'Câți km sunt de la Anzio la Roma?', 'Ce e "coperto" la restaurant?', 'Cine a inventat espresso-ul?',
      'Ce înseamnă "dolce far niente"?', 'Care e cea mai populară pastă în Lazio?',
      'Cât costă un espresso la bar în Italia?', 'Ce e "passeggiata"?',
      'În ce an a fost debarcarea de la Anzio?', 'Ce înseamnă "magari"?',
      'Care e diferența dintre gelato și ice cream?', 'Ce floare apare pe steagul Italiei?',
      'Ce înseamnă "al dente"?', 'Care e capitala regiunii Lazio?',
      'Ce înseamnă "aperitivo"?', 'Câte regiuni are Italia?',
      'Ce e "siesta" în italiană?', 'Ce valută se folosea înainte de euro în Italia?',
      'Ce e un "cornetto" în Italia?', 'Cum se zice "noroc" la toast în italiană?',
      'Ce e "bruschetta" și cum se pronunță corect?', 'În ce an s-a unit Italia?',
      'Ce înseamnă "andiamo"?', 'Ce e "piazza"?',
      'Care e cel mai lung râu din Italia?', 'Ce e "focaccia"?',
      'Ce înseamnă "allora"?', 'Câți locuitori are Roma?',
      'Ce e "trattoria" vs "ristorante"?', 'Ce înseamnă "ciao" inițial?',
      'Care e cel mai înalt vulcan activ din Europa continentală?', 'Ce e "il conto"?',
      'Ce înseamnă "basta"?', 'Ce e "pranzo" vs "cena"?',
      'Câte insule mari are Italia?', 'Ce e "cappuccino" și de ce nu se bea după ora 11?',
      'Ce înseamnă "che bella"?', 'Ce e "la dolce vita" (filmul)?',
      'Care e cel mai mic stat din lume, înconjurat de Roma?',
      'Ce e "pesto" și de unde provine?', 'Ce înseamnă "grazie mille"?',
      'Ce e "tiramisù" literal tradus?', 'Ce e "supermercato"?',
      'În ce regiune e Anzio?', 'Ce e "gelato artigianale"?',
      'Cum se zice "îmi pare rău" în italiană?', 'Ce e "la spiaggia libera"?',
      'Ce emperador s-a născut la Anzio?', 'Cine a fost Nero?',
    ],
    variant: '📱 Digital mode: făceți un Kahoot live pe telefon cu întrebări custom despre vacanță!'
  },
  {
    id: 'storytelling',
    emoji: '📖',
    name: 'La Grande Storia',
    subtitle: 'Povestea epică colectivă',
    players: '5-17',
    time: '20-40 min',
    difficulty: '⭐',
    description: 'Construiți o poveste împreună, pas cu pas. Fiecare persoană adaugă o propoziție (sau două). Povestea pornește normal dar inevitabil degenerează în absurd, dramă, și cel puțin o referință la gelato. E literatura la nivel de terasă.',
    rules: [
      'Cineva începe cu o propoziție: "Era o seară fierbinte la Anzio când..."',
      'Următorul continuă cu maxim 2 propoziții. NU poți contrazice ce s-a spus.',
      'La fiecare 5 persoane, se introduce un TWIST obligatoriu (moderatorul trage un cartonaș)',
      'Povestea trebuie să includă: cel puțin 3 persoane din grup (pe nume), un loc real din Anzio, și un moment de gelato.',
      '📝 Cineva notează/înregistrează. La final, se citește/ascultă din nou. Râsul e garantat.',
    ],
    words: [
      'Apare un pescar misterios', 'Cineva găsește o hartă secretă', 'Poliția italiană apare',
      'Se sparge o sticlă de vin prețios', 'Un pisoi adoptă grupul', 'Se declanșează o furtună subită',
      'Apare o celebritate la masă alăturată', 'Cineva dispare pentru 2 ore',
      'Se descoperă un tunel sub casă', 'Toată mâncarea dispare din frigider misterios',
      'Un papagal repetă exactă o conversație privată', 'Un gondolier cântă o serenadă nesolicitat',
      'Apare o scrisoare într-o sticlă pe plajă', 'Se aude un sunet ciudat din pivniță',
      'Un grup de turiști confundă pe cineva cu o celebritate', 'Se organizează spontan o flotă de caiac',
      'Un gelato are un efect neașteptat', 'Cineva uită unde a parcat',
      'Se găsește o monedă romană antică pe plajă', 'Un copil local bate pe toți la un joc de cărți',
      'Un delfin apare în zona unde înoată grupul', 'Cineva pierde ochelarii de soare în mare',
      'Un chelner aduce un fel greșit dar mult mai bun', 'Se aude o operă cantată live de undeva',
      'UN NPC random se alătură grupului la masă', 'Apare o vulpe pe terasă',
      'Cineva face un discovery culinar șocant', 'Telefonul sună cu un număr necunoscut din Italia',
      'Un vânt puternic fură toate prosoapele de pe plajă', 'Cineva declară că vrea să rămână definitiv',
      'Un pescar oferă „afacerea vieții" la pește proaspăt', 'Apare un arcobaleno spectaculos',
      'Cineva calcă pe un arici de mare', 'Un satelit apare vizibil pe cer nocturn',
      'Cineva primește un compliment de la un italian random', 'Un câine urmărește grupul 3 km',
      'Un local povestește o legendă despre Anzio', 'Cineva găsește o persoană pe care o cunoaște de acasă',
      'O furtună de vară trece în 10 minute exact', 'Cineva descoperă un talent ascuns la bucătărie',
      'Un fotograful amator face „cea mai bună poză ever"', 'Un grup de copii italieni îi învață un joc',
      'Apare un pescar cu o poveste absolut incredibilă', 'Un gelato cade dramatic pe podea',
      'Cineva confundă sarea cu zahărul la gătit', 'Un muzicant stradal cântă exact melodia favorită',
      'Un semn ciudat apare pe cer (nu e OZN... sau ba da?)', 'Trenul e anulat — improvizare totală',
      'Se organizează un concurs spontan pe plajă', 'O pisică fură un pește de pe tarabă',
    ],
    variant: '🎭 Drama edition: fiecare propoziție trebuie spusă cu TON DRAMATIC, ca într-un film italian din anii 60. Gesticulare obligatorie.'
  },
  {
    id: 'philosophical-debate',
    emoji: '🤔',
    name: 'Il Grande Dibattito',
    subtitle: 'Dezbateri filozofice absurde pe terasă',
    players: '4-17',
    time: '30-60 min',
    difficulty: '⭐⭐',
    description: 'Un joc de dezbateri filozofice amuzante unde fiecare echipă primește o poziție ridicolă pe care trebuie să o apere cu argumente "logice". Cel mai convingător absurd câștigă. Se bea vin, se gesticulează, se vorbește prostii cu aer intelectual.',
    rules: [
      '2 echipe (sau 2 debaters + juriu). Se trage un subiect random. O echipă e PRO, alta CONTRA.',
      'Fiecare echipă are 2 minute să-și pregătească argumentele (șoapte conspiratoriale incluse).',
      'Runda 1: Fiecare echipă prezintă 3 argumente principale (max 2 min/echipă).',
      'Runda 2: Contraargumente și atacuri — fiecare echipă combate punctele adversarului (1 min/ech).',
      'Runda 3: Pledoaria finală — closing statement dramatic, cu gesticulare italiană obligatorie (30 sec/ech).',
      'Juriul (restul grupului) votează prin aplauze. Echipa cu cele mai tari aplauze câștigă.',
      '🎭 BONUS: puncte extra pentru: accente italiene, referințe la mâncare, invocarea "bunicii" ca autoritate, citarea unor "studii" imaginare.',
    ],
    words: [],
    debateTopics: [
      'Fericirea e o decizie zilnică sau o consecință a circumstanțelor? PRO: mindset is everything. CONTRA: spune-i asta cuiva fără bani.',
      'E mai bine să fii respectat sau iubit? PRO: respectul durează. CONTRA: iubirea vindecă.',
      'Poate exista o relație de cuplu fără compromisuri majore, sau compromisul E relația?',
      'Succesul financiar aduce libertate sau doar o cușcă mai mare și mai frumoasă?',
      'E mai curajos să rămâi într-o situație dificilă sau să pleci?',
      'Ai prefera să știi exact când mori sau să nu știi niciodată?',
      'Copiii te fac mai fericit sau doar mai ocupat? Sinceritate totală, senza filtri.',
      'E mai important să ai dreptate sau să ai pace în relație?',
      'Dacă ai putea trăi oriunde în lume, fără restricții — ai pleca? Chiar ai pleca?',
      'Gelozia e un semn de iubire sau de insecuritate? Discuss.',
      'Poate un om să se schimbe fundamental după 30 de ani, sau ne mințim că e posibil?',
      'E mai bine să crești un copil strict sau liber? Unde e linia?',
      'Banii pot cumpăra fericire? PRO: da, se numește "liniște". CONTRA: nu, se numește "iluzie".',
      'Poate exista prietenie reală între un bărbat și o femeie? No cap, risposta onesta.',
      'Dacă ai putea să-ți dai un sfat la 20 de ani, care ar fi — și l-ai fi ascultat?',
      'E mai important ce lași în urmă ca moștenire sau cum ai trăit tu de fapt?',
      'Monogamia e naturală sau o construcție socială? Attenzione: teren minat.',
      'Ești produsul deciziilor tale sau al împrejurărilor? Cât control ai cu adevărat?',
      'E mai bine să fii sincer și nepopular sau diplomat și iubit de toți?',
      'Social media ne conectează sau ne distruge sănătatea mentală? Be real.',
      'Un om fără ambiție e leneș sau doar în pace cu sine? Perspective, prego.',
      'Poți iubi cu adevărat pe cineva dacă nu te iubești pe tine? Sau e doar o frază de Instagram?',
      'E mai greu să ierți sau să ceri iertare? Ce necesită mai mult curaj?',
      'Ce înseamnă "a o duce bine" — bani, sănătate, relații, sau libertatea de a nu face nimic?',
      'Ar trebui să ne alegem partenerii cu capul sau cu inima? Care tribunal decide?',
      'Poate un cuplu să supraviețuiască fără atracție fizică, doar pe respect și prietenie?',
      'Educația formală e necesară pentru succes sau e un sistem învechit? Debate serio.',
      'Ce contează mai mult la un om: intențiile sau rezultatele? Judecăm pe ce?',
      'E mai bine să ai o viață scurtă dar spectaculoasă, sau lungă și liniștită?',
      'Ar trebui să spui mereu adevărul sau există minciuni necesare? Dove e limita?',
      'Egoismul sănătos există sau e doar egoism normalizat?',
      'Ce te definește mai mult: cea mai mare reușită sau cea mai mare greșeală?',
      'E mai important să fii un părinte bun sau un profesionist desăvârșit? Poți fi ambele realistic?',
      'Nostalgia e frumoasă sau periculoasă? Trăim în trecut sau îl idealizăm?',
      'Dacă ai 10 milioane de euro mâine, ce s-ar schimba de fapt? Ce NU s-ar schimba?',
      'Un om introvertit poate fi lider mai bun decât un extrovertit? La vita reale, non la teorie.',
      'E mai bine să regret ce ai făcut sau ce NU ai făcut? Experiența voastră reală.',
      'Prietenia veche dar distantă valorează mai mult decât una nouă dar intensă?',
      'Putem fi cu adevărat obiectivi față de propriile greșeli, sau avem nevoie de oglinzi externe?',
      'La final de viață, contează mai mult aventurile trăite sau relațiile construite?',
    ],
    variant: '🧙 Varianta Oracle: o persoană din grup e „Oracolul" care decide câștigătorul printr-o profeție ambiguă. Nimeni nu are voie să conteste Oracolul.'
  },
];

// Game state
let currentGameId = null;
let gameWordIndex = 0;

// ─── WEATHER FORECAST DATA ────────────────────────────────

const WEATHER_DAYS = [
  { date: '17 iun', day: 'Mier', icon: '☀️', high: 28, low: 19, wind: '12 km/h SW', desc: 'Senin / Soleggiato' },
  { date: '18 iun', day: 'Joi',  icon: '☀️', high: 29, low: 20, wind: '10 km/h W', desc: 'Senin / Soleggiato' },
  { date: '19 iun', day: 'Vin',  icon: '🌤️', high: 28, low: 19, wind: '14 km/h SW', desc: 'Parțial senin / Parz. nuvoloso' },
  { date: '20 iun', day: 'Sâm',  icon: '☀️', high: 30, low: 21, wind: '8 km/h S', desc: 'Senin / Soleggiato' },
  { date: '21 iun', day: 'Dum',  icon: '☀️', high: 31, low: 22, wind: '6 km/h SE', desc: 'Caniculă / Molto caldo' },
  { date: '22 iun', day: 'Lun',  icon: '🌤️', high: 29, low: 20, wind: '15 km/h W', desc: 'Parțial senin / Parz. nuvoloso' },
  { date: '23 iun', day: 'Mar',  icon: '⛅', high: 27, low: 19, wind: '18 km/h NW', desc: 'Nori trecători / Nuvole passeggere' },
  { date: '24 iun', day: 'Mier', icon: '☀️', high: 29, low: 20, wind: '11 km/h SW', desc: 'Senin / Soleggiato' },
  { date: '25 iun', day: 'Joi',  icon: '☀️', high: 30, low: 21, wind: '9 km/h S', desc: 'Senin / Soleggiato' },
  { date: '26 iun', day: 'Vin',  icon: '🌤️', high: 28, low: 19, wind: '13 km/h SW', desc: 'Parțial senin / Parz. nuvoloso' },
  { date: '27 iun', day: 'Sâm',  icon: '☀️', high: 29, low: 20, wind: '10 km/h W', desc: 'Senin — Ultima zi! / Ultimo giorno!' },
];

const DAILY_FUN_SUGGESTIONS = [
  { emoji: '🏖️', title: 'Ziua de plajă totală', desc: 'Cremă solară, prosop, carte, și zero planuri. Marea face restul. La prânz: panini de la chioșcul de pe faleză.', for: 'Toată echipa' },
  { emoji: '🍕', title: 'Pizza-making class cu toți', desc: 'Aluat, mozzarella, pomodoro. Fiecare își face propria capodoperă. Copiii pun ce vor. Adulții judecă în secret.', for: 'Mixt adulți-copii' },
  { emoji: '🚤', title: 'Excursie cu barca pe coastă', desc: 'Închiriați o barcă (sau ferry la Ponza). Luați spritz la bord. Fotografiați coastă. Reveniți bronzați și fericiți.', for: 'Adulți + copii mari' },
  { emoji: '🍦', title: 'Gelato crawl — testare științifică', desc: 'Traseu prin 4-5 gelaterii. La fiecare: o cupă mică, o aromă nouă. Notezi: textură, cremozitate, wow-factor. Final: verdict oficial.', for: 'Toată echipa' },
  { emoji: '🏛️', title: 'Zi de cultură: Roma Express', desc: 'Tren dimineață, Colosseum + Fontana di Trevi + paste la trattoria din Trastevere. Seara: înapoi la plajă.', for: 'Cei aventuroși' },
  { emoji: '🎣', title: 'Pescuit + piață + gătit împreună', desc: 'Dimineață la port cu pescarii. Cumperi pește proaspăt de la piață. Seara: cină preparată de grup pe terasă.', for: 'Grupul mare' },
  { emoji: '🌅', title: 'Sunset aperitivo pe faleză', desc: 'Ora 19:00. Terasă cu vedere la mare. Aperol, Negroni, sucuri pentru copii. Fotografii cu apusul. „Che bella!" x50.', for: 'Toată echipa' },
  { emoji: '🏊', title: 'Olimpiada Anzio — competiții pe plajă', desc: 'Volleyball, natație, curse cu lingura și oul, aruncatul cu moneda în fontană. Medalii din carton + folie de aluminiu.', for: 'Mixt adulți-copii' },
  { emoji: '🛵', title: 'Scooter day — Vespa pe coastă', desc: 'Închirieri de scootere, ochelari de soare, și cale liberă pe SS601. Dolce Vita mode: ON.', for: 'Adulți cu permis' },
  { emoji: '🎭', title: 'Seară de improvizație + karaoke', desc: 'Pe terasă, cu boxă portabilă. Scenete, cântece italiene, concurs de accent. Vecinii aplaudă (sarcastic).', for: 'Toată echipa' },
  { emoji: '🐚', title: 'Treasure hunt pe plajă', desc: 'Hartă a comorii desenată pe hârtie. Scoici, pietre colorate, sticlă mată. Premiul final: gelato (of course).', for: 'Copii (+ adulți competitivi)' },
  { emoji: '🍷', title: 'Wine tasting la Castelli Romani', desc: 'La 30 min de Anzio. Colinele au cantine spectaculare. Frascati, Marino — pick your poison. Designated driver obligatoriu.', for: 'Adulți' },
  { emoji: '📖', title: 'Zi de dolce far niente', desc: 'Lectură pe plajă, siestă la umbră, plimbare lentă prin centru. Zero plan. Zero stress. Perfetto così.', for: 'Toată echipa' },
  { emoji: '🌊', title: 'Coastal walk Anzio → Nettuno', desc: '5 km pe litoral. Plaje, stânci, bărci, și cimitirul american WWII. Apoi gelato la Nettuno și bus înapoi.', for: 'Cei activi' },
  { emoji: '🎨', title: 'Desen & pictură pe terasă', desc: 'Creioane, acuarele, hârtie. „Pictați ce vedeți." Copiii pictează marea. Adulții pictează vinul. Toți câștigă.', for: 'Mixt adulți-copii' },
];

const AI_RESPONSES = {
  rome: [
    'Roma? ROMA?! Stai să înțeleg: ai mare la 50 de metri, vin pe terasă, și tu vrei să mergi unde sunt 3 milioane de turiști care se ceartă pe selfie sticks?\n\nAnaliza noastră: Nu. Assolutamente no.\nColosseum-ul va fi acolo și peste 2.000 de ani.\nEspresso-ul ăsta nu.\nPrioritizează, agente. Prioritize. Dai priorità.',
    'Am rulat simularea „Zi la Roma în iunie":\n\n07:00 — Trezire eroică\n08:30 — Bus Anzio→Roma (1h de existență pe roți)\n10:00 — Colosseum: coada e de 847 persoane. Le numeri pe toate.\n13:00 — „Hai să mâncăm undeva" → 45 min de căutat restaurant cu Google la 37°C\n14:00 — Mâncare mediocră la preț de Michelin\n16:00 — Vatican: alte 200 de persoane. Sistina e plină. Nu vezi tavanul.\n18:00 — „Hai acasă" → Bus COMPLET\n21:00 — Ajungi acasă destroyed.\n\nSimularea alternativă „Zi la Anzio":\n10:00 — Te trezești.\n10:05 — Plajă.\n10:06 — Gelato.\n\nQual è la tua scelta, agente?',
    'Am consultat departamentul de logistică (un pescăruș de pe dig).\n\nVerdictul: „Ca-CAW!" (traducere: „De ce ai pleca de la mare, imbecilule?")\n\nRoma e supraestimată în iunie.\nȘtii ce nu e supraestimat?\nAnzio. Il sole. Il mare. Il vino sulla terrazza.\nAndiamo nowhere. Restiamo qui.',
    'Am calculat eficiența energetică:\n\nMergi la Roma → arde 2.400 de calorii\nBei un Prosecco pe terasă → arde 0 calorii dar câștigi 2.400 de fericire\n\nConversie: 1 Prosecco = 1 zi la Roma din punct de vedere al satisfacției.\nÎn plus, Prosecco-ul nu are coadă la bilete.',
    'Fun fact: Roma a fost fondată de doi frați crescuți de o lupoaică.\nAnzio a fost fondată de Nero, care a făcut o vilă pe plajă și a zis „qui sto bene".\n\nCine pare mai inteligent? Exact.\nStai la plajă. Fii ca Nero (without the fire part).',
    'ANALISI COMPARATIVA:\n\n🏛️ Roma: Artă, cultură, istorie\n→ dar și: căldură, turiști, pickpockets, prețuri triple\n\n🏖️ Anzio: Mare, soare, liniște\n→ dar și: vin, paste, gelato, somn, fericire, repetiție\n\nConclusion: Sometimes the best culture is NO culture.\nJust vibes. Solo vibes.',
    'Întrebarea ta a activat protocolul anti-Roma.\n\nRoma e pentru oamenii care vor să vadă lucruri.\nAnzio e pentru oamenii care vor să SIMTĂ lucruri.\nCum ar fi: nisipul sub picioare. Briza pe față. Vinul pe bară.\nÈ una questione di filosofia, non di geografia.',
    'Dacă totuși insisti pe Roma: du-te la Trastevere seara.\nMănâncă cacio e pepe la Da Enzo.\nBea un Negroni pe Ponte Sisto.\nUită de Vatican — l-ai văzut pe Instagram deja.\n\nPoi torna ad Anzio. Perché qui è casa. 🏠',
  ],
  pasta: [
    'Paste sau vin? PASTE SAU VIN?!\n\nAceastă întrebare este considerată crimă împotriva umanității de către Tribunalul Internațional al Gastronomiei (TIG).\n\nRăspunsul corect: AMBELE. Sempre. Together. Insieme.\nPastele fără vin sunt doar carbohidrați tristi.\nVinul fără paste e doar alcoolism elegant.\nÎmpreună sunt ARTĂ. Sunt RELIGIE. Sunt ANZIO.',
    'Raport carbonara oficial:\n\n✅ Guanciale — VERIFICAT (anything else is a CRIME)\n✅ Pecorino Romano — VERIFICAT (parmezan? vade retro)\n✅ Ou — VERIFICAT (crud, da. deal with it)\n✅ Piper negru — VERIFICAT (generous, per carità)\n❌ Smântână — ABSOLUT NU.\n\nItalianul de la masa 7 a început deja să plângă doar citind asta.\nUn moment de reculegere per la panna.\nRest in pasta. 🍝',
    'Am scanat 47 de restaurante din Anzio cu algoritmul nostru de AI culinară.\n\nDescoperire: TOATE servesc paste excelente.\nCele mai bune? Cele la care te trimite un local, nu Google.\n\nApproach recomandat:\n1. Găsește un italian peste 60 de ani\n2. Întreabă: „Dove si mangia bene?"\n3. Urmărește-l\n4. Comandă ce comandă el\n5. Thank me later\n\nAlternativă: orice loc cu meniu scris pe tablă cu cretă = win.',
    'Porții recomandate de pasta al giorno:\n\n🟢 1 porție — Supraviețuire. Minim vital.\n🟡 2-3 porții — Fericire optimă. Sweet spot italiano.\n🟠 4-5 porții — Rispettabile. Sei quasi italiano.\n🔴 6+ — Ai nevoie de pantaloni noi. Gli onori sono tuoi.\n\nMaximum recomandat: Conceptul nu există.\nAm căutat în baza de date. Niente. Nada. Nothing.\nItalienilor nimeni nu le-a impus limite. E going great.',
    'Anzio AI recomandă protocolul „Carbonara per la Pace":\n\n1 porție paste : 1.5 pahare vin : 1 espresso chaser\nDovedit științific* (*nedovedit, dar testat extensiv pe terasă)\n\nEfecte secundare pozitive:\n- Fericire extremă\n- Tendință de a declara „mi-am găsit locul în viață"\n- Incapacitate de a te ridica de pe scaun timp de 30 min\n\nEffetti collaterali: nessuno. Solo gioia.',
    'Fun fact: Italia produce 3.6 milioane de tone de paste pe an.\nÎn 10 zile la Anzio, grupul nostru va consuma aproximativ... 3.5 milioane.\n\nNu suntem problema. Suntem SOLUȚIA.\nSusținem economia locală. Siamo eroi della gastronomia.',
    'Am analizat eternal debate: Amatriciana vs. Carbonara.\n\n🍅 Amatriciana: tomate, guanciale, pecorino, peperoncino\n🥚 Carbonara: ou, guanciale, pecorino, piper\n\nVerdictul Anzio AI: Ambele. Azi una, mâine alta.\nRepeta fino alla fine dei tempi.\n\n„Dar cacio e pepe?" — Ah, vedem că ești un om de cultură. Anche quella. Sempre.',
    'Pasta e viață. Il vino e filosofie. Insieme sono religione.\n\nBun venit la Chiesa della Pasta, Anzio.\nRitualul zilnic:\n- Dimineața: espresso (pregătire spirituală)\n- Prânzul: primo piatto (comuniune cu carbohidrații)\n- Seara: al doilea primo piatto + vin (elevare)\n\nSe nu credi, hai la masă. Vedrai. Crederai.',
  ],
  weather: [
    'BULETINUL METEO ANZIO AI — EDIȚIE SPECIALĂ:\n\n☀️ Azi: Soare. Perfetto.\n☀️ Mâine: Soare. Ancora perfetto.\n☀️ Poimâine: Soare. Sempre perfetto.\n☀️ Duminică: Crezi că se schimbă ceva? No.\n☀️ Luni: Ancora e tutto bene.\n\nSuntem în Italia, în iunie, la mare.\nVremea nu ÎNDRĂZNEȘTE să se poarte urât.\nIl meteo ha paura di noi. 🌞',
    'Am consultat 47 de modele meteorologice internaționale.\n\n- ECMWF (European): ☀️\n- GFS (American): ☀️\n- JMA (Japonez): ☀️\n- Pescarul din port (Local): ☀️☀️☀️\n- Bunica: „Ia-ți o jachetă" (ignorat)\n\nCONCLUZIE UNANIMĂ: Ia cremă solară, nu umbrelă.\nMeteo verdict: APPROVED for beach operations.',
    'Raport meteo tehnic avansat:\n\n06:00 — Il sole se trezește. Tu nu. Doarmi come un angelo.\n10:00 — 26°C. Plaja te cheamă. Tu pretinzi că mai dormi.\n11:00 — 28°C. OK, te-ai trezit. Espresso. Plajă.\n14:00 — 31°C. Ombrellone obbligatorio. Gelato consigliato.\n16:00 — 29°C. A doua sesiune de mare.\n18:00 — 27°C. Briza perfectă per aperitivo.\n20:00 — Apus. 347 poze identice. Toate magnifique.\n23:00 — 24°C. Terasă. Vino. Stelle. Conversazione. Perfezione.',
    'Știi ce e cel mai frumos la vremea din Anzio?\nNU trebuie verificată.\n\nE soare. Mereu soare. Sempre sole.\n\n„Dar dacă plouă?" — Nu plouă. E iunie. E Italia.\n„Dar pe radar..." — Radarul minte. Noi nu.\n„Dar accuweather zice..." — Accuweather nu a fost niciodată la Anzio.\n\nTe rog frumos, nu mai verifica il meteo.\nIeși afară. Uită-te la cer. Ecco: ☀️.\nFatto.',
    'ALERTĂ METEO CRITICĂ:\n\n🔴 Nivel de urgență: APLICĂ cremă SPF 50\n🟡 Nivel de pericol UV: RIDICAT (il sole italiano non perdona)\n🟢 Nivel de gelato necesar: MAXIM\n🟢 Nivel de mare: PERFETTO (22-24°C)\n🟢 Nivel de aperitivo: OBBLIGATORIO după ora 18\n\nCondiții per la missione: IDEALI.\nPermission to proceed: GRANTED.\nAndiamo al mare. 🏖️',
    'Comparație meteo internațională, iunie 2026:\n\n🇬🇧 Londra: 18°C, ploaie, regret existențial\n🇷🇴 București: 35°C, asfalt topit, suflet topit\n🇮🇹 Anzio: 28°C, brise marine, perfecțiune pură\n\nConclusion: We chose correctly.\nAnzi, non c\'è stata scelta. È stato destino. 🌊',
  ],
  pay: [
    'ALGORITM AVANSAT DE DETERMINARE: CINE PLĂTEȘTE?\n\nStep 1: Cine a comandat a 4-a sticlă de vin?\nStep 2: Cine a zis „hai, doar încă una"?\nStep 3: Cine „era la baie" când a venit nota data trecută?\n\nDacă toate 3 indică aceeași persoană: PLĂTEȘTE.\nDacă nu: Paul. Mereu Paul.\nÈ la regola non scritta dell\'Operazione Anzio.',
    'MODEL DE DEEP LEARNING APLICAT:\n\n1. Numără espresso-urile consumate per persoana\n2. Înmulțește cu rundele de paste comandate\n3. Împarte la numărul de dezbateri filozofice inițiate\n4. Adaugă coeficientul de „hai să mai luăm ceva"\n\nCine are scorul cel mai mare: PAGA. Plătește. Pays.\n\nNotă: modelul a fost calibrat pe date de la 3 cine italiene.\nAcuratețe: 94.3%.\nContestații: respinse.',
    'Cele 5 metode testate de Anzio AI:\n\n🎲 Random (zaruri): Corect matematic. Zero dramă. Plictisitor.\n🗣️ „Io pago!" (voluntary): Generos în 12% din cazuri. Fals în restul de 88%.\n🧮 Split egal: Matematic impecabil. Emoțional devastator pentru cine a mâncat salată.\n🏃 Fuga strategică: Ilegal. Eficient. NOT recommended (officially).\n🤌 Metoda italiană: Cine face cel mai mare gest cu mâinile plătește.\n\nRecomandare AI: Split egal + bacșiș generos.\nItalia funcționează cu generozitate e caffè.',
    'Am analizat TOATE notele grupului din simularea pre-misiune.\n\nDescoprire ȘOCANTĂ:\nCel care comandă cel mai mult = cel care propune „hai să împărțim egal".\nCoincidență? AI-ul credence che no. Noi nu.\n\nSoluția italiană autentică:\n„Offro io!" → se ceartă 15 minute → nimeni nu câștigă →\n→ chelnerul aduce nota → tăcere → cineva zice „va bene, split" →\n→ toți de acord → finalmente pace.\n\nÈ una tradizione. Rispettala.',
    'Formula savantă Anzio AI™:\n\nTotal ÷ (nr persoane × coeficient de vinovăție × pasta aggravante)\n+ TVA morală\n+ supplì della discordia\n= Toți plătesc egal dar unul plătește „puțin mai mult"\n\nCine e „puțin mai mult"?\nCel care a zis „ragazzi, vi recomand vinul ăsta". QUEL tipo.\nAlways. Ogni volta.',
    'SOLUȚIE DIPLOMATICĂ:\n\nRota della Fortuna del Pagamento™\nFiecare seară, se învârte roata:\n- „Plătesc eu!" (nobody believes you)\n- „Split egal" (everyone sighs)\n- „Cel mai tânăr plătește" (unfair ma divertente)\n- „Cel mai bronzat plătește" (logică: zero. dramma: massima)\n- „Ultimul care ajunge la masă plătește" (chaos totale)\n\nNoi recomandăm: rotazione. Ogni sera qualcun altro.\nDemocrazia e bella. Anche al ristorante.',
  ],
  espresso: [
    '7 espresso „prea multe"? PREA MULTE?!\n\nAceastă afirmație a fost raportată la Ministerul Italian al Cafelei.\nUn funcționar a citit-o, a râs, și-a băut al 9-lea espresso, apoi a aruncat raportul la gunoi.\n\nÎn Italia, 7 espresso se numește „marți de dimineață".\n10 se numește „o zi normală".\n15 se numește „creativitate".\n\nNon c\'è un limite. Non c\'è mai stato.\nBevi, agente. È il tuo dovere.',
    'Ghid definitiv de espresso italian:\n\n☕ Espresso — standard, echivalentul a „bună dimineața"\n☕☕ Doppio — „Ho dormito 4 ore e semne di arrabbiato"\n🥛 Macchiato — „Sunt sofisticat" (and you ARE)\n🍶 Lungo — „Am timp, non ho fretta"\n🥛 Cappuccino (dimineața) — Acceptabil. Corect.\n🥛 Cappuccino (după ora 11) — CRIMINE. Turiști detected.\n☕ Caffè corretto (cu grappa) — „Am avut o zi grea" la ora 9\n🧊 Caffè shakerato — Summer vibes maxime\n\nRegulă de aur: NICIODATĂ cappuccino dopo pranzo.\nItalians will JUDGE you. Silently. Poi parlano dietro.',
    'Analiză cost-benefit espresso:\n\n💰 Cost: €1.00-1.50 per espresso\n⚡ Energie: 4h de productivitate per shot\n🧠 Creativitate: +47% per espresso (studiu Anzio AI)\n😊 Fericire: inquantificabilă\n\nROI: 1.847%\nComparație: bursa dă 7% pe an. Espresso-ul dă 1.847% pe zi.\n\nConclusion: Espresso > S&P 500.\nInvest wisely. Investi saggiamente. ☕📈',
    'Am consultat baza de date a consumului de espresso la nivel mondial.\n\nDescoperire: Finlandezii beau cel mai mult cafea per capita.\nDAR: finlandezii beau cafea-filtru.\nItalienei beau ESPRESSO.\n\nDiferența?\nCafea-filtru = apă murdară cu delicatețe de cafea\nEspresso = concentrat de viață, filozofie, și joi dimineață\n\nNon c\'è paragone. No comparison. Fără comparație.',
    'Warning din sistem: Ai depășit limita recomandată de espresso.\n\n...\n\nHa ha. Glumeam.\nNU EXISTĂ limită recomandată.\nPentru că nimeni nu a avut curajul să impună una.\n\nOrganizația Mondială a Sănătății a încercat.\nItalia a amenințat cu ieșirea din ONU.\nS-au retras rapid.\n\nBevi. Sei libero. L\'espresso è un diritto umano. ☕',
    'Protocolul espresso Operazione Anzio:\n\n☕ 07:00 — Primo espresso al căsii (eyes still closed)\n☕ 09:00 — Secondo espresso la bar (con cornetto)\n☕ 11:00 — Terzo espresso di sopravvivenza\n☕ 14:00 — Quarto espresso post-pranzo (obligatoriu per la digestione)\n☕ 16:00 — Quinto espresso pomeridiano (why not)\n☕ 18:00 — Sesto espresso pre-aperitivo (controverso ma necessario)\n☕ 22:00 — Settimo espresso dopo cena (și dormi ca un bebè, somehow)\n\nTotal: 7 minimum. Everything above is BONUS.\nAndiamo. Il bar aspetta.',
  ],
  beach: [
    'Plaja din Anzio e ca un jacuzzi natural infinit.\nCu excepția că e mai mare. Are pește. Are apusuri.\nȘi nu trebuie să plătești intrare.\n\nPlus: nimeni nu-ți chronometrează câte ore stai.\nNici nu-ți zice „session over".\nStai cât vrei. Fino a quando vuoi.\n\nSingura regulă: SPF 50. Il sole italiano non perdona.\nDar marea tireniană mângâie. Equilibrio perfetto. ⚖️',
    'Protocolul ideal di spiaggia Anzio AI:\n\n09:30 — Sosire strategică. Plasare prosop cu precizie militară.\n10:00 — Prima baie + exclamație obligatorie: „Che bella acqua!"\n10:30 — Carte / somn / conversazione profonda\n12:00 — Panino + birra la bar de pe plajă\n13:00 — Siesta sotto l\'ombrellone (NON-NEGOTIABLE)\n15:00 — A doua sesiune de mare. Acum e mai cald. Mai bine.\n16:30 — Gelato break. Pistacchio. Always.\n17:30 — Ultima scufundare. „Ancora 5 minuti"\n18:00 — Douc / schimb → Aperitivo pe faleză\n\nRepetă zilnic × 10 zile = paradiso terrestre.\nThat\'s the formula. Non cambiare niente.',
    'Classificarea oficială a plajelor din Anzio:\n\n🏖️ Spiaggia libera — Gratuită. Autentică. Poate fi aglomerată dar are CHARACTER.\n🏖️ Stabilimento balneare — €15-20, șezlong, umbrelă, civilizație cu gelato service.\n🏖️ Plajele secrete — Întreabă un local. Gratis, goale, paradis.\n\nRecomandare AI: Rotazione tra tutte e tre.\nZiua 1: libera (authentic experience)\nZiua 2: stabilimento (comfort)\nZiua 3: secret beach (adventure)\nRepeta. Ogni giorno una nuova avventura.',
    'Temperatura mării: 22-24°C în iunie.\nNisip: fin și auriu.\nSoare: constant, generós, implacabil.\nApus: SPECTACULOS (zilnic, ore 20:30, same show, never boring).\n\nSingura problemă:\nNu vei mai vrea să pleci. Mai.\nDar asta e o problemă per domani.\nAnzi, per dopodomani.\nAnzi, per settembre. Forse.\n\nAncora un tuffo? Sì, un altro. L\'ultimo... promesso. 🌊',
    'Am analizat toate activitățile posibile la Anzio:\n\n🏖️ Plajă: BEST\n🏛️ Vizitat ruine: OK but not plajă\n🍝 Mâncat paste: GREAT dar tot ai nevoie de plajă\n🍷 Băut vin: ALSO GREAT dar afterwards... plajă\n🛵 Scooter tour: Fun dar se termină... la plajă\n\nObservi un pattern? Toate drumurile duc la plajă.\nTutti i cammini portano alla spiaggia.\nAll roads lead to the beach.\n\nÈ un segno. Follow the sign. 🏖️',
    'Mare Tirenică — fun facts pe care nu le știai:\n\n🐙 Polpo (caracatiță) poate fi văzut în ape puțin adânci\n🐠 Peștii sunt friendly (dacă nu ești pescar)\n🌊 Valurile sunt blajine — perfect per bambini\n🦀 Crabs exist. Mind your toes. (Nimic serios.)\n🐬 Delfini ocazional! (Ask locals WHERE)\n\nMarea Tireniană: 9/10.\nAr fi 10/10 dar scade un punct pentru meduze ocazionale.\nRimedio: nu le atinge. Simple. Semplice.',
  ],
  gelato: [
    'Gelato zilnic nu e o opțiune. E o OBLIGAȚIE MORALĂ.\nToți marii filosofi greci, romani și italieni susțin acest lucru.*\n\n🟢 Pistacchio — religie (cel BUN e gri-verde, nu neon)\n🟤 Cioccolato fondente — certitudine într-o lume incertă\n🟡 Limone — refresh maxim la 35°C\n⚪ Fiordilatte — testul adevărat al calității unei gelaterii\n🔴 Fragola — doar cu căpșuni REALE, altfel e genocid culinar\n\n*Sursă: Nu există. Dar ar fi susținut-o.\nIl gelato è un diritto fondamentale. Punto.',
    'Am calculat traseul optim de Gelato Crawl prin Anzio:\n\n📍 Stop 1: Gelateria din port (warmup, una coppetta piccola)\n📍 Stop 2: Gelateria din centru (main event, due gusti)\n📍 Stop 3: Gelateria de pe faleză (finale, con vista sul mare)\n\nDistanța totală: 2.1 km\nGelatouri consumate: 3 coppe\nCaloriile arse mergând: ~180 kcal\nCaloriile consumate: ~540 kcal\nBilanț caloric: -360 kcal\n\nMatematica nu e în favoarea noastră.\nBut who\'s counting? Nobody. Mai contează? No.\nÎncă un gelato? SÌ.',
    'Ghid practic de recunoaștere gelato ADEVĂRAT:\n\n✅ BUN: Culori naturale, muted, nu-ți sar în ochi\n❌ RĂU: Culori neon radioactive care strălucesc in dark\n✅ BUN: Pistacchio e gri-verzui (naturally ugly)\n❌ RĂU: Pistacchio e verde fosforescent (artificially pretty)\n✅ BUN: Se topește relativ repede (ingrediente naturale)\n❌ RĂU: Stă ca soldatul la 35°C (ce naiba e în el?!)\n\nRegula de aur: dacă gelateria arată ca un curcubeu neon, FUGI.\nSe sembra troppo bello, probabilmente è falso.\nCome molte cose nella vita.',
    'Anzio AI a calculat: 3 porzioni de gelato al giorno = fericire optimă.\n\n📊 Graficul fericirii:\n1 gelato = Funcțional. Respiră. Zâmbește puțin.\n2 gelato = Fericit. Începe să vadă frumusețea în toate.\n3 gelato = EUFORIE. Declară public „aici vreau să mor".\n4+ gelato = Transcendență. Vorbește cu marea. Marea răspunde.\n0 gelato = ERROR 404: Purpose not found. De ce ai mai venit în Italia?\n\nTarget zilnic minim: 2\nTarget ambițios: 3\nLimit: DOES NOT EXIST.\n\nLa vita è breve. Il gelato è la risposta.',
    'Costul gelato-ului: €2.50-4.00 per porție.\nValoarea gelato-ului: INESTIMABILĂ.\n\nROI analysis:\n- Investment: €3.00\n- Return: un moment de fericire pură, absolută, neclintită\n- Memories: permanente\n- Regret de a nu fi luat: SHATTERING\n\nConcluzie financiară: Gelato e cea mai bună investiție pe metru pătrat din Italia.\nWall Street ar trebui să facă ETF-uri pe pistacchio.\n\nReco final: Cumpără gelato. Ogni volta che puoi. 🍦',
    'Fun fact: Italia produce peste 600 milioane kg de gelato pe an.\n\nFun fact 2: Diferența dintre gelato și înghețată:\n- Gelato: mai puțin aer, mai multe flavor, mai puțin grăsime → SUPERIOR\n- Înghețată: mai mult aer → te simți plin dar sufletul e gol\n\nFun fact 3: La Anzio, gelato se mănâncă ORICÂND.\n08:00 — „E prea devreme?" No.\n14:00 — „La prânz?" Absolutely.\n23:00 — „La 11 noaptea?" ESPECIALLY.\n\nÎn Italia non ci sono orari per il gelato.\nC\'è solo il momento e il gusto.',
  ],
  default: [
    'Anzio AI a analizat întrebarea ta cu rețele neurale alimentate cu limoncello artizanal.\n\nProcesare completă.\nRezultat: Răspunsul e mereu PLAJA.\nPlaja e mereu răspunsul.\n\nA fost un test? Sper că nu.\nOricum, il consiglio è lo stesso:\nMare. Soare. Vin. Paste. Repetă.\nQuesta è la vita. Questa è Anzio.',
    'Întrebare interesantă...\n\nAm rulat-o prin computerul nostru cuantic alimentat cu espresso dublu:\n\n*bzzzt* *whirrrr* *clonk*\n\nRezultat: 42.\nSau paste. Probabil paste.\nSau vinul de aseară care încă procesează.\n\nIn ogni caso, la risposta è dentro di te.\nȘi probabil implică o a treia porție de ceva.',
    'Am consultat divizia de informații maritime (un pescăruș inteligent).\n\nPescărușul a zis: *stares at you* *steals your panino*\n\nTraducere oficială: „Nu te gândi prea mult. Sei in vacanza.\nComandă încă un espresso și rilassati.\nLa vita è semplice. Tu o complichi."\n\nPescărușul are dreptate. Il gabbiano ha sempre ragione.',
    'Procesare cu rețele neurale de ultimă generație...\n\n...\n...\n\nEROARE 404: Răspuns Serios Negăsit.\nEROARE 405: Motivație de a fi serios: Negăsită.\nEROARE 406: Cât espresso a băut acest AI: TOO MANY.\n\nAlternativă sugerată: Bucură-te de il tramonto.\nSugestie secundară: Mai mult limoncello.\nSugestie terțiară: Absolutamente ogni cosa che ti fa felice.\n\nAnzio AI over and out. 🫡',
    'Anzio AI a rulat 10.000 de simulări Monte Carlo pe întrebarea ta.\n\nÎn 9.997 dintre ele, decizia corectă a fost: NU face nimic.\nÎn 2 simulări, cineva a comandat încă o porție de paste.\nÎntr-o simulare, un pescar a rezolvat totul fără să fie întrebat.\n\nToate rezultatele au fost considerate ACCEPTABILE.\nConclusion: Nu contează ce faci. Contează că ești aici.\nE nella vita, è nella spiaggia, è nell\'anima.',
    'Am analizat situația din toate unghiurile posibile.\n14 dimensiuni. 3 limbi. 2 cafele.\n\nConcluzia: Mâine. Rezolvă mâine.\nAzi e ziua de „niente di niente".\nSau cum zic italienii: „dolce far niente" — dulcea artă de a nu face nimic.\n\nMâine e... tot la fel, probabil.\nȘi poimâine.\nDar nu te stresa. E o artă, nu e lene.\nÈ filosofia. È cultura. È Anzio.',
    'Consultare cu inteligența artificială locală (un pescar din port, 73 ani, 4 espresso la activ):\n\n„Boh, chi se ne frega."\n\nTraducere liberă: „Cine-și mai bate capul cu asta?"\nTraducere poetică: „Viața e scurtă, marea e mare, vinul e bun. Ce altceva mai vrei?"\n\nÎnțelepciune: nivel MAXIM.\nRecomandare: adoptă filosofia pescarului.\nFii ca Paolo il Pescatore. Fii liber.',
    'RĂSPUNS CLASIFICAT — NIVEL OMEGA:\n\nRăspunsul există undeva între al 2-lea espresso și al 4-lea pahar de vin.\n\nÎn acel interval magic:\n- Totul are sens\n- Viața pare simplă\n- Italia pare casa ta\n- Nu există probleme, doar oportunități de paste\n\nMult noroc să găsești exact momentul.\nCredem în tine. Chiar credem.\nAndiamo, agente. La missione continua. 🫶',
    'Procesoarele mele lucrează la capacitate maximă...\n\n...dar s-au oprit să admire il tramonto.\n\nAtragem atenția: chiar și o inteligență artificială are nevoie de beauty breaks.\nApusul de la Anzio e clasificat nivel SSS (Super Spectaculos Serios).\n\nÎncearcă iar mâine.\nSau nu. Sei in vacanza.\nFai quello che senti. Do what you feel.\nFă ce simți.\n\nThree languages, one message: RELAXEAZĂ-TE.',
    'Interogare trimisă la sediul central Anzio AI (o terasă cu vedere la mare).\n\nRăspuns primit de la CEO (o pisică portocalie):\n*se linge pe lăbuță*\n*te privește*\n*se întoarce cu spatele*\n\nTraducere din limbaj felin: „Problema ta nu există. Tu o inventezi. Oprește-te. Bucură-te. Dormi la soare."\n\nÎn concluzie: fii ca pisica.\nLa gatta ha ragione. I gatti hanno SEMPRE ragione.\nMeow means ciao. 🐱',
    'Sistemul nostru de deep learning a procesat cererea ta prin 7 straturi de rețele neurale:\n\nStrat 1: Procesare text → OK\nStrat 2: Analiză semantică → OK\nStrat 3: Corelație cu baza de date → BEACH DETECTED\nStrat 4: Validare logică → MARE > TOATE\nStrat 5: Verificare emoțională → SEI FELICE?\nStrat 6: Coffee break → ☕ (necesitate de sistem)\nStrat 7: Output final → VAI AL MARE.\n\nConclusion: un grafic complicat arată că mare > muncă > gânduri > overthinking.\nConfidență: 100%. Margine de eroare: zero.',
    'Am consultat baza de date a tuturor vacanțelor din istoria umanității.\n\nDe la grecii antici la influencerii de pe Instagram.\nToate concluziile unanime: problema ta se rezolvă cu un Aperol Spritz.\n\nDacă nu: doi Aperol Spritz.\nDacă tot nu: încetează să ai probleme.\nȘi bea Spritz-ul.\n\nL\'Aperol risolve tutto. È scientifico.\n(Sursa: il barista. Ma lui îi credem.)',
    'Domanda analizată. Risposta preparată.\n\nDar mai întâi: ai băut apă azi?\nAi pus cremă solară?\nAi mâncat ceva besides espresso?\n\nDacă DA la toate: bravo, sei un agente responsabile.\nDacă NU: risolvi prima queste cose.\n\nPoi torna con la tua domanda.\nAnzio AI are grijă de tine. Sempre.\nCome una nonna italiana. Cu mai puțină mâncare forțată.\n(Actually, cu la fel de multă mâncare forțată.)',
    'FINAL ANSWER from Anzio AI:\n\nViața e simplă la Anzio.\nSvegliati. Espresso. Mare. Paste. Vino. Tramonto. Stelle. Dormi.\nRepetă × 10 zile.\n\nNu complica lucrurile.\nNon complicare le cose.\nDon\'t overthink it.\n\nÎn cele din urmă, ne vom aminti:\nnu ce am făcut, ci cum ne-am simțit.\n\nȘi la Anzio, cum ne simțim?\nBENE. Sempre bene. 🌊☀️🍝🍷🫶',
  ]
};

const AI_DISCLAIMERS = [
  'Disclaimer: Anzio AI non è responsabile per nessuna decisione presa sulla base di questa risposta. Noi consigliamo, voi decidete, tutti mangiamo.',
  'Acuratețe: 12%. Încredere: 97%. Espresso consumat la generare: 4. Regrete: nessuno.',
  'Questo risposta è stata generata da un algoritmo alimentato esclusivamente con limoncello artigianale di Anzio.',
  'Reminder: This AI has no actual intelligence. But neither do vacation decisions. E va bene così.',
  'Powered by 3 espressos, zero accountability, e una gatta arancione che ci giudica dalla finestra.',
  'Răspuns verificat de departamentul de calitate (una gatta del porto che ci ignora con disprezzo regale).',
  'Nicio inteligență artificială nu a fost rănită în producerea acestui răspuns. Doar câteva espresso-uri au fost sacrificate.',
  'Confidenza nel risultato: altissima. Basi scientifiche: zero. Vibes: immaculate.',
];

// Intel report templates
// Intel report templates — Main: RO, Secondary: IT/EN
const INTEL_REPORT_TEMPLATES = [
  {
    title: 'RAPORT ZILNIC DE SITUAȚIE / RAPPORTO GIORNALIERO',
    lines: [
      'Ziua misiunii: {day} din 10',
      'Status operațional: ACTIV / ATTIVO',
      'Rezerve espresso: {pct}% (în scădere — riserve in calo)',
      'Moralul grupului: SUSPECT DE RIDICAT',
      'Consum paste: {pasta} kg (peste prognoze — sopra previsioni)',
      'Dezbateri filosofice inițiate: {debates}',
      'Fraze italiene încercate: {phrases} (reușite / riuscite: {success})',
      'Poze cu apusul: {photos} (unice: 2)',
      'Decizie în curs: Unde mâncăm diseară (ETA: 3 ore)',
      'Meteo: ☀️ Perfetto (come sempre)',
      '',
      'NOTĂ: Agentul {person} necesită monitorizare.',
      'Ultima locație: {location}.',
      'Status: {status}',
    ]
  },
  {
    title: 'EVALUARE SĂPTĂMÂNALĂ A AMENINȚĂRILOR / VALUTAZIONE SETTIMANALE',
    lines: [
      'NIVEL AMENINȚARE: RIDICAT (legat de vin — livello vino)',
      '',
      'Amenințări principale identificate / Minacce principali:',
      '▸ Depășire buget gelato: probabilitate {p1}%',
      '▸ Incident nocturn pe terasă: probabilitate {p2}%',
      '▸ Excursie spontană la Roma fără plan: probabilitate {p3}%',
      '▸ Întreruperea lanțului de aprovizionare cu espresso: probabilitate {p4}%',
      '▸ Maraton de paste neplanificat: probabilitate {p5}%',
      '',
      'Operativ cu risc maxim: {person}',
      'Motiv / Motivo: {reason}',
      '',
      'Recomandare: Creșteți rezervele de espresso.',
      'Recomandare secundară: Acceptați haosul. Accettate il caos.',
    ]
  },
  {
    title: 'EVALUARE PERSONAL / VALUTAZIONE PERSONALE',
    lines: [
      'SUBIECT: {person}',
      'NUME DE COD / NOME IN CODICE: {codename}',
      'NIVEL ACCES: ESPRESSO-{level}',
      '',
      'PUNCTE FORTE / PUNTI DI FORZA:',
      '▸ {strength1}',
      '▸ {strength2}',
      '',
      'PUNCTE SLABE / DEBOLEZZE:',
      '▸ {weakness1}',
      '▸ {weakness2}',
      '',
      'EVALUARE GENERALĂ: Apt pentru misiunea Anzio.',
      'Notă specială / Nota speciale: {note}',
    ]
  }
];

const SUSPECT_CODENAMES = [
  'Il Professore', 'La Volpe', 'Il Capitano', 'L\'Artista',
  'Il Filosofo', 'La Sirena', 'Il Navigatore', 'L\'Espresso',
  'Il Diplomatico', 'La Contessa', 'Il Pirata', 'La Stellina',
  'Il Comandante', 'L\'Inventore', 'La Danzatrice',
];

const SUSPECT_STRENGTHS = [
  'Abilități excelente de negociere (testate la piața de pește)',
  'Toleranță superioară la espresso (7+ pe zi / al giorno)',
  'Poate găsi un restaurant fără nicio recenzie pe Google',
  'Timing impecabil pentru fotografii la apus / tramonto',
  'Lider natural în urgențe legate de paste',
  'Fluent în gesturi (certificare italiană în așteptare)',
  'Expert în sieste tactice (orice suprafață, oricând)',
  'Expert în convertirea oricărei conversații în filosofie',
  'Selecție strategică de vin sub presiune / sotto pressione',
  'Securizare avansată a teritoriului de prosop pe plajă',
];

const SUSPECT_WEAKNESSES = [
  'Nu poate rezista să comande \"doar încă un\" espresso',
  'Întârziat cronic la micul dejun / colazione',
  'Încredere periculoasă în pronunția italiană',
  'Tendință de a forma legături emoționale cu pisicile vagaboande',
  'Se pierde la 200m de casă / dalla casa',
  'Fizic incapabil de a sări peste gelato',
  'Începe dezbateri filosofice la ore nepotrivite',
  'Confundă stânga cu dreapta pe străzile italiene',
  'Nu poate spune nu la limoncello',
  'Adoarme la jumătatea propoziției după ora 23 / le undici',
];

const SUSPECT_NOTES = [
  'Nu trebuie lăsat singur cu bugetul casei.',
  'Necesită minimum 3 espresso înainte de a fi operațional.',
  'Cunoscut pentru a împrieteni fiecare pisică locală într-o rază de 1km.',
  'A fost semnalat de Google Maps ca \"necoordinat\".',
  'Notă din misiunea anterioară: \"Nu lăsați această persoană să comande pentru grup.\"',
  'Informațiile sugerează că subiectul ar putea, în secret, să-i placă să se trezească devreme.',
  'Apt pentru misiune DAR NU pentru navigație / navigazione.',
  'Recomandat: mențineți contact vizual cu grupul în permanență.',
];

// ─── UTILITY FUNCTIONS ────────────────────────────────────

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function padZero(n) {
  return n.toString().padStart(2, '0');
}

function randomTime() {
  return `${padZero(randInt(0, 23))}:${padZero(randInt(0, 59))}`;
}

function fillTemplate(str) {
  return str
    .replace(/\{n\}/g, () => randInt(3, 12))
    .replace(/\{time\}/g, () => randomTime())
    .replace(/\{day\}/g, () => randInt(1, 10))
    .replace(/\{pct\}/g, () => randInt(15, 85))
    .replace(/\{pasta\}/g, () => randInt(8, 45))
    .replace(/\{debates\}/g, () => randInt(3, 18))
    .replace(/\{phrases\}/g, () => randInt(12, 67))
    .replace(/\{success\}/g, () => randInt(1, 5))
    .replace(/\{photos\}/g, () => randInt(47, 384))
    .replace(/\{person\}/g, () => pick(PEOPLE).name)
    .replace(/\{location\}/g, () => pick(LOCATIONS))
    .replace(/\{status\}/g, () => pick(['Operativo', 'Pausa espresso', 'Scomparso (probabilmente al mare)', 'Negozia al mercato del pesce', 'Riposo strategico']))
    .replace(/\{p[1-5]\}/g, () => randInt(45, 99))
    .replace(/\{reason\}/g, () => pick([
      'Consumo eccessivo di espresso',
      'Tendenza ad iniziare dibattiti filosofici',
      'Attaccamento sospetto alla gelateria locale',
      'Fiducia eccessiva nelle abilità di navigazione',
      'Non resiste a ordinare pasta dopo mezzanotte'
    ]))
    .replace(/\{codename\}/g, () => pick(SUSPECT_CODENAMES))
    .replace(/\{level\}/g, () => randInt(3, 9))
    .replace(/\{strength[12]\}/g, () => pick(SUSPECT_STRENGTHS))
    .replace(/\{weakness[12]\}/g, () => pick(SUSPECT_WEAKNESSES))
    .replace(/\{note\}/g, () => pick(SUSPECT_NOTES));
}

// ─── TOAST ─────────────────────────────────────────────────

let _toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  if (_toastTimer) clearTimeout(_toastTimer);
  toast.classList.add('show');
  _toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    _toastTimer = null;
  }, 2200);
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('📋 Copiato! Pronto per WhatsApp 😎');
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('📋 Copiato! Pronto per WhatsApp 😎');
  });
}

// ─── CONFETTI ──────────────────────────────────────────────

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#f59e0b', '#22d3ee', '#f43f5e', '#a855f7', '#22c55e', '#fde68a'];

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 4 + 2,
      color: pick(colors),
      speed: Math.random() * 3 + 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.15,
      drift: (Math.random() - 0.5) * 1.5,
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;

    particles.forEach(p => {
      if (p.y < canvas.height + 20) {
        active = true;
        p.y += p.speed;
        p.x += p.drift;
        p.angle += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - (p.y / canvas.height) * 0.5);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    frame++;
    if (active && frame < 300) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

// ─── WEATHER FORECAST ──────────────────────────────────────

function initWeather() {
  const container = document.getElementById('weather-days');
  if (!container) return;

  // Determine which vacation day it is (if during trip)
  const tripStart = new Date('2026-06-17');
  const now = new Date();
  const tripDayIndex = Math.floor((now - tripStart) / (1000 * 60 * 60 * 24));

  let html = '';
  WEATHER_DAYS.forEach((w, i) => {
    const isToday = i === tripDayIndex;
    html += `
      <div class="weather-day ${isToday ? 'today' : ''}">
        <div class="weather-day-label">${w.day}</div>
        <div class="weather-day-label">${w.date}</div>
        <div class="weather-icon">${w.icon}</div>
        <div class="weather-temp">${w.high}°</div>
        <div class="weather-wind" style="color: #57534e;">${w.low}° min</div>
        <div class="weather-wind">💨 ${w.wind}</div>
      </div>`;
  });
  container.innerHTML = html;

  // Set daily fun suggestion
  refreshDailyFun();
}

function refreshDailyFun() {
  const container = document.getElementById('daily-fun');
  if (!container) return;

  const suggestion = pick(DAILY_FUN_SUGGESTIONS);
  container.innerHTML = `
    <div class="flex items-start gap-3">
      <span class="text-3xl flex-shrink-0">${suggestion.emoji}</span>
      <div>
        <div class="font-display font-semibold text-stone-200 text-base mb-1">${suggestion.title}</div>
        <p class="text-stone-400 text-sm mb-2">${suggestion.desc}</p>
      </div>
    </div>`;
}

// ─── COUNTDOWN ─────────────────────────────────────────────

let countdownInterval;

function updateCountdown() {
  const now = new Date();
  const diff = MISSION_DATE - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '🏖️';
    document.getElementById('cd-hours').textContent = 'WE';
    document.getElementById('cd-minutes').textContent = 'ARE';
    document.getElementById('cd-seconds').textContent = 'LIVE';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cd-days').textContent = padZero(days);
  document.getElementById('cd-hours').textContent = padZero(hours);
  document.getElementById('cd-minutes').textContent = padZero(mins);
  document.getElementById('cd-seconds').textContent = padZero(secs);
}

function setDailyTip() {
  const tipIndex = Math.floor(Math.random() * PREP_TIPS.length);
  const tipNumber = Math.floor(Math.random() * 99) + 1;
  const tipEl = document.getElementById('tip-text');
  if (tipEl) {
    tipEl.style.opacity = '0';
    setTimeout(() => {
      tipEl.textContent = `Preparation tip #${tipNumber}: ${PREP_TIPS[tipIndex]}`;
      tipEl.style.opacity = '1';
    }, 300);
  }
}

let tipRotationInterval = null;

function startTipRotation() {
  setDailyTip();
  // Rotate every 60-180 seconds (random interval each time)
  function scheduleNext() {
    const delay = (60 + Math.floor(Math.random() * 120)) * 1000; // 60-180s
    tipRotationInterval = setTimeout(() => {
      setDailyTip();
      scheduleNext();
    }, delay);
  }
  scheduleNext();
}

function initCountdown() {
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
  startTipRotation();
}

// ─── INCIDENT GENERATOR ───────────────────────────────────

let incidentCounter = 0;
let currentIncident = null;
let usedIncidentIndexes = [];

function generateIncident() {
  incidentCounter++;
  const person = pick(PEOPLE);
  const location = pick(LOCATIONS);
  const risk = pick(RISK_LEVELS);
  const refNum = `ANZ-2026-${padZero(incidentCounter).padStart(4, '0')}`;

  // Pick a pair that hasn't been used recently
  if (usedIncidentIndexes.length >= INCIDENT_PAIRS.length - 2) usedIncidentIndexes = [];
  let pairIdx;
  do { pairIdx = randInt(0, INCIDENT_PAIRS.length - 1); } while (usedIncidentIndexes.includes(pairIdx));
  usedIncidentIndexes.push(pairIdx);

  const pair = INCIDENT_PAIRS[pairIdx];
  const event = fillTemplate(pair.event);
  const outcome = fillTemplate(pick(pair.outcomes));

  currentIncident = { person, location, event, outcome, risk, refNum };

  // Animate reveal
  const lines = document.querySelectorAll('.incident-line');
  lines.forEach(l => { l.classList.remove('visible'); l.style.opacity = '0'; });

  document.getElementById('incident-ref').textContent = refNum;

  setTimeout(() => {
    document.getElementById('inc-person').textContent = `${person.emoji} ${person.name} — ${person.trait}`;
    lines[0].classList.add('visible'); lines[0].style.opacity = '1';
  }, 100);

  setTimeout(() => {
    document.getElementById('inc-location').textContent = `📍 ${location}`;
    lines[1].classList.add('visible'); lines[1].style.opacity = '1';
  }, 300);

  setTimeout(() => {
    document.getElementById('inc-event').textContent = event;
    lines[2].classList.add('visible'); lines[2].style.opacity = '1';
  }, 500);

  setTimeout(() => {
    document.getElementById('inc-outcome').textContent = outcome;
    lines[3].classList.add('visible'); lines[3].style.opacity = '1';
  }, 700);

  setTimeout(() => {
    const riskBadge = document.getElementById('inc-risk');
    riskBadge.textContent = `${risk.emoji} ${risk.level} — ${risk.desc}`;
    riskBadge.style.background = risk.bg;
    riskBadge.style.color = risk.color;
  }, 900);

  // Shake button
  const btn = document.getElementById('btn-incident');
  btn.classList.add('animate-shake');
  setTimeout(() => btn.classList.remove('animate-shake'), 500);
}

function shareIncident() {
  if (!currentIncident) {
    showToast('⚠️ Prima generează un incidente!');
    return;
  }
  const i = currentIncident;
  const text = `⚠️ RAPPORTO INCIDENTE ANZIO\n━━━━━━━━━━━━━━━━━━━\nREF: ${i.refNum}\n\n👤 Agente: ${i.person.emoji} ${i.person.name}\n📍 Locazione: ${i.location}\n📋 Evento: ${i.event}\n💥 Risultato: ${i.outcome}\n\n${i.risk.emoji} Livello Rischio: ${i.risk.level}\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── QUARTIERE GENERALE (HQ) ──────────────────────────────

const HQ_TRIP_DAYS = [];
for (let d = 17; d <= 27; d++) {
  HQ_TRIP_DAYS.push({ date: `2026-06-${String(d).padStart(2,'0')}`, label: `${d} Iun`, day: d });
}

const PLANNER_CATEGORIES = [
  { key: 'activities', icon: '🏖️', label: 'Activități propuse' },
  { key: 'menu', icon: '🍝', label: 'Meniu / Mâncare' },
  { key: 'wakeup', icon: '⏰', label: 'Ora de trezire / Program' },
  { key: 'transport', icon: '🚗', label: 'Transport' }
];

const CHECKLIST_ITEMS = [
  '🧴 Cremă solară SPF50', '🩱 Costume de baie (x3)', '🧢 Pălărie / Șapcă',
  '🩴 Papuci de plajă', '👟 Încălțăminte de mers', '🕶️ Ochelari de soare',
  '💊 Medicamente personale', '🔌 Adaptor priză IT (tip L)',
  '📱 Încărcător + cablu lung', '🧳 Rucsac mic de zi',
  '🏊 Prosop de plajă', '💧 Sticlă apă reutilizabilă',
  '📖 Carte / Kindle', '🎲 Un joc de societate',
  '🧒 Jucării pentru copii', '📋 Documente + CI/pașaport',
  '💳 Card bancar (zero comision)', '🗺️ Offline maps descărcate'
];

let currentPlannerDay = HQ_TRIP_DAYS[0].date;

function initHQ() {
  // Pre-render checklist so it's ready when the tab opens
  renderChecklist();
}

function switchHQTab(tabName) {
  document.querySelectorAll('[data-hq-tab]').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.hqTab === tabName);
  });
  document.querySelectorAll('.hq-tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `hq-tab-${tabName}`);
  });
  if (tabName === 'planner') initPlanner();
  if (tabName === 'notes') renderNotes();
  if (tabName === 'logistics') renderChecklist();
  if (tabName === 'propuneri') renderPropuneri();
  if (tabName === 'budget') renderBudget();
  if (tabName === 'admin' && _adminUnlocked) _renderAdminPanel();
}

// ─── FIREBASE SYNC ─────────────────────────────────────────
// Real-time data sync across all devices via Firebase Realtime Database.
// localStorage remains the instant read source; Firebase is the shared truth.
// If Firebase is not configured, the app runs in offline/localStorage-only mode.

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDcFo1TVfVKldRd10M9KXZig4MRODlKl9U',
  authDomain: 'lioran-airt-2c42c.firebaseapp.com',
  databaseURL: 'https://lioran-airt-2c42c-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'lioran-airt-2c42c',
  storageBucket: 'lioran-airt-2c42c.firebasestorage.app',
  messagingSenderId: '865615722466',
  appId: '1:865615722466:web:932ad3b7ebc942b8b02bbb'
};

const AnzioSync = {
  db: null,
  ready: false,
  _pushing: {},  // tracks keys currently being pushed to avoid echo

  async init() {
    if (typeof firebase === 'undefined') {
      console.warn('[AnzioSync] Firebase SDK not loaded — offline mode');
      return;
    }
    if (!FIREBASE_CONFIG.databaseURL || FIREBASE_CONFIG.databaseURL === '') {
      console.warn('[AnzioSync] Firebase not configured — offline mode. Fill in FIREBASE_CONFIG in app.js.');
      return;
    }
    try {
      firebase.initializeApp(FIREBASE_CONFIG);
      this.db = firebase.database();
      this.ready = true;
      console.log('[AnzioSync] Firebase connected ✓');
      // Pull PINs first (critical for security), then rest of data
      await this.pullPins();
      console.log('[AnzioSync] PINs loaded ✓');
      this.pullAll().then(() => {
        this.listenAll();
        console.log('[AnzioSync] Real-time listeners active ✓');
      });
    } catch (e) {
      console.error('[AnzioSync] Firebase init error:', e);
    }
  },

  async pullPins() {
    if (!this.ready) return;
    try {
      const pinSnap = await this.db.ref('pins').once('value');
      if (pinSnap.exists()) {
        const pins = pinSnap.val();
        Object.entries(pins).forEach(([name, pin]) => {
          localStorage.setItem(`anzio_pin_${name}`, pin);
        });
      }
    } catch (e) {
      console.warn('[AnzioSync] Pull pins failed:', e);
    }
  },

  // Check PIN against Firebase directly (fallback if localStorage missed it)
  async checkPinFromCloud(name) {
    if (!this.ready) return null;
    try {
      const snap = await this.db.ref('pins/' + name).once('value');
      if (snap.exists()) {
        const pin = snap.val();
        localStorage.setItem(`anzio_pin_${name}`, pin); // cache locally
        return pin;
      }
    } catch (e) {
      console.warn('[AnzioSync] PIN cloud check failed:', e);
    }
    return null;
  },

  push(key, data) {
    if (!this.ready) return;
    this._pushing[key] = true;
    this.db.ref(key).set(data)
      .then(() => { setTimeout(() => { delete this._pushing[key]; }, 500); })
      .catch(e => { delete this._pushing[key]; console.warn(`[AnzioSync] Push ${key} failed:`, e); });
  },

  async pullAll() {
    if (!this.ready) return;
    const syncMap = {
      notes:     'anzio_notes',
      planner:   'anzio_planner',
      propuneri: 'anzio_propuneri',
      budget:    'anzio_budget',
      checklist: 'anzio_checklist'
    };
    for (const [fbKey, lsKey] of Object.entries(syncMap)) {
      try {
        const snap = await this.db.ref(fbKey).once('value');
        if (snap.exists()) {
          localStorage.setItem(lsKey, JSON.stringify(snap.val()));
        }
      } catch (e) {
        console.warn(`[AnzioSync] Pull ${fbKey} failed:`, e);
      }
    }
    // PINs already pulled by pullPins() — skip here
    // Re-render all sections after pulling cloud data
    AnzioSync._reRenderAll();
  },

  listenAll() {
    if (!this.ready) return;
    const syncMap = {
      notes:     { local: 'anzio_notes',     render: () => { if (typeof renderNotes === 'function') renderNotes(); } },
      planner:   { local: 'anzio_planner',   render: () => { if (typeof renderPlannerDay === 'function') renderPlannerDay(); } },
      propuneri: { local: 'anzio_propuneri',  render: () => { if (typeof renderPropuneri === 'function') renderPropuneri(); } },
      budget:    { local: 'anzio_budget',     render: () => { if (typeof renderBudget === 'function') renderBudget(); } },
      checklist: { local: 'anzio_checklist',  render: () => { if (typeof renderChecklist === 'function') renderChecklist(); } }
    };
    Object.entries(syncMap).forEach(([fbKey, config]) => {
      this.db.ref(fbKey).on('value', snap => {
        // Skip echo from our own push
        if (this._pushing[fbKey]) return;
        if (snap.exists()) {
          localStorage.setItem(config.local, JSON.stringify(snap.val()));
          config.render();
        }
      });
    });
    // Listen for PIN changes from other devices (e.g. admin reset)
    this.db.ref('pins').on('value', snap => {
      if (this._pushing['pins']) return;
      if (snap.exists()) {
        const pins = snap.val();
        Object.entries(pins).forEach(([name, pin]) => {
          localStorage.setItem(`anzio_pin_${name}`, pin);
        });
      }
    });
  },

  _reRenderAll() {
    if (typeof renderNotes === 'function') renderNotes();
    if (typeof renderPlannerDay === 'function') renderPlannerDay();
    if (typeof renderPropuneri === 'function') renderPropuneri();
    if (typeof renderBudget === 'function') renderBudget();
    if (typeof renderChecklist === 'function') renderChecklist();
  }
};

// ── PLANNER ──

function getPlannerData() {
  try { return JSON.parse(localStorage.getItem('anzio_planner') || '{}'); } catch { return {}; }
}

function savePlannerData(data) {
  localStorage.setItem('anzio_planner', JSON.stringify(data));
  AnzioSync.push('planner', data);
}

function initPlanner() {
  const tabsContainer = document.getElementById('planner-day-tabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = HQ_TRIP_DAYS.map(d =>
    `<button class="crew-tab${d.date === currentPlannerDay ? ' active' : ''}" onclick="selectPlannerDay('${d.date}')" data-planner-day="${d.date}">${d.label}</button>`
  ).join('');

  renderPlannerDay();
}

function selectPlannerDay(date) {
  currentPlannerDay = date;
  document.querySelectorAll('[data-planner-day]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.plannerDay === date);
  });
  renderPlannerDay();
}

function renderPlannerDay() {
  const container = document.getElementById('planner-day-content');
  if (!container) return;

  const data = getPlannerData();
  const dayData = data[currentPlannerDay] || {};
  const dayObj = HQ_TRIP_DAYS.find(d => d.date === currentPlannerDay);
  const dayLabel = dayObj ? `${dayObj.day} Iunie 2026` : currentPlannerDay;

  let html = `<div class="font-display text-lg font-bold text-stone-200 mb-4">📆 ${dayLabel}</div>`;

  PLANNER_CATEGORIES.forEach(cat => {
    const items = dayData[cat.key] || [];
    html += `<div class="planner-category">`;
    html += `<div class="planner-cat-header">${cat.icon} ${cat.label}</div>`;

    items.forEach((item, idx) => {
      html += `<div class="planner-item">
        <span>• ${escapeHtml(item)}</span>
        <button class="planner-save-btn" onclick="savePlannerItemToPropuneri('${currentPlannerDay}','${cat.key}',${idx})" title="Salvează în Propuneri Tampite">🤡</button>
        <button class="planner-item-del" onclick="removePlannerItem('${currentPlannerDay}','${cat.key}',${idx})">✕</button>
      </div>`;
    });

    html += `<div class="planner-add-row">
      <input type="text" class="hq-input" style="flex:1;font-size:0.8rem;padding:0.35rem 0.6rem;" placeholder="+ adaugă..." id="planner-input-${cat.key}" onkeydown="if(event.key==='Enter')addPlannerItem('${currentPlannerDay}','${cat.key}')">
      <button class="planner-add-btn" onclick="addPlannerItem('${currentPlannerDay}','${cat.key}')">+</button>
    </div>`;
    html += `</div>`;
  });

  container.innerHTML = html;
}

function addPlannerItem(date, category) {
  const input = document.getElementById(`planner-input-${category}`);
  if (!input || !input.value.trim()) return;

  const data = getPlannerData();
  if (!data[date]) data[date] = {};
  if (!data[date][category]) data[date][category] = [];
  data[date][category].push(input.value.trim());
  savePlannerData(data);
  renderPlannerDay();
}

function removePlannerItem(date, category, index) {
  if (!checkDeletePassword()) return;
  const data = getPlannerData();
  if (data[date] && data[date][category]) {
    data[date][category].splice(index, 1);
    savePlannerData(data);
    renderPlannerDay();
  }
}

function clearAllPlanner() {
  if (!checkDeletePassword()) return;
  if (confirm('Sigur vrei să ștergi tot planificatorul?')) {
    savePlannerData({});
    renderPlannerDay();
    showToast('🗑️ Planificator resetat!');
  }
}

function exportPlannerWhatsApp() {
  const data = getPlannerData();
  let text = '📋 PLANIFICATOR ANZIO 2026\n━━━━━━━━━━━━━━━━━━━\n';
  let hasContent = false;

  HQ_TRIP_DAYS.forEach(day => {
    const dayData = data[day.date];
    if (!dayData) return;
    const hasItems = PLANNER_CATEGORIES.some(cat => (dayData[cat.key] || []).length > 0);
    if (!hasItems) return;

    hasContent = true;
    text += `\n📆 ${day.day} Iunie\n`;
    PLANNER_CATEGORIES.forEach(cat => {
      const items = dayData[cat.key] || [];
      if (items.length > 0) {
        text += `${cat.icon} ${cat.label}:\n`;
        items.forEach(item => { text += `  • ${item}\n`; });
      }
    });
  });

  if (!hasContent) {
    showToast('📋 Planificatorul e gol — adaugă ceva întâi!');
    return;
  }
  text += '\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org';
  copyToClipboard(text);
}

function checkDeletePassword() {
  const pw = prompt('🔐 Introdu parola de ștergere:');
  if (pw !== '72526') {
    if (pw !== null) showToast('🚫 Parolă greșită! Nice try, agente.');
    return false;
  }
  return true;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ── NOTES (with voting) ──

function getNotesData() {
  try { return JSON.parse(localStorage.getItem('anzio_notes') || '[]'); } catch { return []; }
}

function saveNotesData(notes) {
  localStorage.setItem('anzio_notes', JSON.stringify(notes));
  AnzioSync.push('notes', notes);
}

// ── USER IDENTIFICATION — NAME LIST + SESSION CONFIRM ──

// Session validation flag — must be true for page access
window._anzioSessionValid = false;

// Session enforcement — re-trigger identity overlay if bypassed via dev tools
setInterval(() => {
  if (window._anzioSessionValid) return;
  const confirmOverlay = document.getElementById('confirm-identity-overlay');
  const nameOverlay = document.getElementById('user-id-overlay');
  // Only re-show if both overlays are hidden — don't interrupt name selection in progress
  const confirmVisible = confirmOverlay && confirmOverlay.classList.contains('active');
  const nameVisible = nameOverlay && nameOverlay.classList.contains('active');
  if (!confirmVisible && !nameVisible) {
    showUserIdentification();
  }
}, 2000);

// Show/hide main content based on session state
function _enforceSession(valid) {
  const main = document.querySelector('main');
  const pwaNav = document.getElementById('pwa-bottom-nav');
  if (valid) {
    if (main) main.style.opacity = '1';
    if (pwaNav) pwaNav.style.pointerEvents = '';
  } else {
    if (main) main.style.opacity = '0.08';
    if (pwaNav) pwaNav.style.pointerEvents = 'none';
  }
}

// Funny confirmation messages (rotated randomly)
const CONFIRM_GREETINGS = [
  'Agenția noastră te-a detectat!',
  'Bine ai revenit, agente!',
  'Ciao! Te-am recunoscut!',
  'Benvenuto/a înapoi!',
  'Aha, tu erai! Ne-am dat seama.',
  'Sistemul SIA te-a identificat!',
  'Fișa ta e deschisă deja.',
  'Ei, cine a venit! Well well well...',
  'Radar-ul Anzio te-a prins!',
  'Te-am așteptat, agente.',
];

const CONFIRM_QUESTIONS = [
  'Confirmi că ești $NAME?',
  'Tu ești $NAME, corect?',
  'Ți se spune $NAME prin zonă, nu?',
  'Dosarul zice că ești $NAME. Confirm?',
  'Agentul $NAME raportează la datorie?',
  'Sistemul crede că ești $NAME. Adevărat?',
  'Scanare retină completă: $NAME. Corect?',
];

function showUserIdentification() {
  const storedName = localStorage.getItem('anzio_username');
  
  if (storedName) {
    // User already identified — show session confirmation
    _showSessionConfirm(storedName);
    return;
  }

  // First visit — show name selection list
  _showNameSelection();
}

function _showNameSelection(message) {
  let overlay = document.getElementById('user-id-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'user-id-overlay';
    document.body.appendChild(overlay);
  }
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  const headerMsg = message || 'Cine ești, agente? Selectează-ți numele din lista de agenți.';

  const namesHtml = PEOPLE.map(p =>
    `<button class="user-id-option" style="text-align:center;" onclick="_selectName('${p.name}')">
      ${p.emoji} ${p.name}
    </button>`
  ).join('');

  overlay.innerHTML = `
    <div class="user-id-modal id-quiz-enter">
      <div class="id-quiz-emblem">🕵️</div>
      <h2 class="font-display text-xl font-bold text-amber-300 mt-3 mb-1">OPERAZIONE ANZIO</h2>
      <p class="text-stone-400 text-xs font-mono mb-1">THE SOIMANS INTELLIGENCE AGENCY</p>
      <div class="id-quiz-divider"></div>
      <p class="text-stone-300 text-sm mb-4">${headerMsg}</p>
      <div class="user-id-options" style="max-height:55vh;overflow-y:auto;padding-right:0.3rem;">
        ${namesHtml}
      </div>
    </div>`;
}

function _isPinRemembered(name) {
  const expiry = localStorage.getItem(`anzio_pin_remember_${name}`);
  if (!expiry) return false;
  return Date.now() < parseInt(expiry, 10);
}

async function _selectName(name) {
  const person = PEOPLE.find(p => p.name === name);

  // Check PIN locally first, then from Firebase as fallback
  let existingPin = localStorage.getItem(`anzio_pin_${name}`);
  if (!existingPin && AnzioSync.ready) {
    existingPin = await AnzioSync.checkPinFromCloud(name);
  }

  if (existingPin) {
    // PIN protected — skip challenge if user opted to remember PIN
    if (_isPinRemembered(name)) {
      localStorage.setItem('anzio_username', name);
      window._anzioSessionValid = true;
      _enforceSession(true);
      closeUserIdOverlay();
      showToast(`🔓 Benvenuto, ${name}! 🤌`);
      _checkAdminVisibility();
      _showBroadcastBanner();
      return;
    }
    // Require PIN verification
    localStorage.setItem('anzio_username', name);
    closeUserIdOverlay();
    _showPinChallenge(name, person);
    return;
  }
  
  localStorage.setItem('anzio_username', name);
  window._anzioSessionValid = true;
  _enforceSession(true);
  closeUserIdOverlay();
  showToast(`🌟 Benvenuto, ${name}! ${person ? person.emoji : ''}`);
  _checkAdminVisibility();
  _showBroadcastBanner();
}

async function _showSessionConfirm(name) {
  const person = PEOPLE.find(p => p.name === name);
  if (!person) {
    // Name not found in PEOPLE list — ask to re-select
    localStorage.removeItem('anzio_username');
    _showNameSelection();
    return;
  }

  // Check if user has a PIN set — if yes, ask for PIN instead (skip if remembered)
  let storedPin = localStorage.getItem(`anzio_pin_${name}`);
  if (!storedPin && AnzioSync.ready) {
    storedPin = await AnzioSync.checkPinFromCloud(name);
  }
  if (storedPin) {
    if (_isPinRemembered(name)) {
      // PIN remembered — auto-confirm without showing challenge
      window._anzioSessionValid = true;
      _enforceSession(true);
      _checkAdminVisibility();
      _showBroadcastBanner();
      return;
    }
    _showPinChallenge(name, person);
    return;
  }

  const greeting = CONFIRM_GREETINGS[Math.floor(Math.random() * CONFIRM_GREETINGS.length)];
  const question = CONFIRM_QUESTIONS[Math.floor(Math.random() * CONFIRM_QUESTIONS.length)].replace('$NAME', name);

  const overlay = document.getElementById('confirm-identity-overlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  overlay.innerHTML = `
    <div class="confirm-id-modal">
      <div class="confirm-id-emoji">${person.emoji}</div>
      <p class="text-stone-500 text-xs font-mono mb-2" style="letter-spacing:0.1em;">${greeting}</p>
      <div class="confirm-id-name">${name}</div>
      <div class="confirm-id-trait">${person.trait}</div>
      <div class="confirm-id-question">${question}</div>
      <div class="confirm-id-btns">
        <button class="btn-confirm" onclick="_confirmSession()">
          ✅ Da, sunt eu! Andiamo!
        </button>
        <button class="btn-not-me" onclick="_switchIdentity()">
          😅 Pfiu... bine că mi-ai spus, nu sunt eu!
        </button>
        ${localStorage.getItem('anzio_pin_' + name) ? `<div style="color:#78716c;font-size:0.7rem;font-family:'JetBrains Mono',monospace;margin-top:0.3rem;">🔐 Ac de Siguranță deja setat.</div>` : `<button class="btn-pin" onclick="_showPinSetup('${name}')">
          🔐 Setează Ac de Siguranță (PIN)
        </button>`}
      </div>
    </div>`;
}

function _confirmSession() {
  const overlay = document.getElementById('confirm-identity-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  window._anzioSessionValid = true;
  _enforceSession(true);
  const name = localStorage.getItem('anzio_username');
  showToast(`🤌 Perfetto, ${name}! Buona missione!`);
  _checkAdminVisibility();
  _showBroadcastBanner();
}

function _switchIdentity() {
  const overlay = document.getElementById('confirm-identity-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  localStorage.removeItem('anzio_username');
  _showNameSelection('Ups! Atunci cine ești de fapt? 🤔 Selectează-ți numele:');
}

function _showPinSetup(name) {
  const overlay = document.getElementById('confirm-identity-overlay');
  if (!overlay) return;

  const existingPin = localStorage.getItem(`anzio_pin_${name}`);
  const hasPin = !!existingPin;

  overlay.innerHTML = `
    <div class="pin-setup-modal">
      <div style="font-size:2.5rem;margin-bottom:0.5rem;">🔐</div>
      <h3 class="font-display text-lg font-bold text-amber-300 mb-1">Ac de Siguranță</h3>
      <p class="text-stone-500 text-xs font-mono mb-3">
        ${hasPin ? 'Ai deja un PIN setat. Poți să-l schimbi sau să-l ștergi.' : 'Setează un PIN secret de 4 cifre. Data viitoare, va trebui introdus ca să accesezi profilul.'}
      </p>
      <div class="id-quiz-divider" style="margin:0.8rem 0;"></div>
      <div style="margin-bottom:1rem;">
        <input type="password" id="pin-input" class="pin-input-field" maxlength="4" pattern="[0-9]*" inputmode="numeric" placeholder="••••" autocomplete="off">
      </div>
      <div style="display:flex;flex-direction:column;gap:0.5rem;align-items:center;">
        <button class="btn-anzio btn-primary text-sm" onclick="_savePin('${name}')" style="width:100%;max-width:200px;">
          💾 ${hasPin ? 'Schimbă PIN' : 'Salvează PIN'}
        </button>
        ${hasPin ? `<button class="btn-anzio btn-secondary text-xs" onclick="_removePin('${name}')" style="width:100%;max-width:200px;">🗑️ Șterge PIN</button>` : ''}
        <button class="btn-anzio btn-secondary text-xs" onclick="_showSessionConfirm('${name}')" style="opacity:0.6;">
          ↩ Înapoi
        </button>
      </div>
    </div>`;
  
  // Focus PIN input
  setTimeout(() => {
    const input = document.getElementById('pin-input');
    if (input) input.focus();
  }, 100);
}

function _savePin(name) {
  const input = document.getElementById('pin-input');
  if (!input) return;
  const pin = input.value.trim();
  if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
    showToast('❌ PIN-ul trebuie să aibă exact 4 cifre!');
    return;
  }
  localStorage.setItem(`anzio_pin_${name}`, pin);
  // Sync PIN to Firebase so it works across all devices
  AnzioSync.push('pins/' + name, pin);
  showToast('🔐 PIN salvat! De acum, trebuie introdus la fiecare login.');
  // Go back to session confirm — which will now require the PIN
  _showSessionConfirm(name);
}

function _removePin(name) {
  localStorage.removeItem(`anzio_pin_${name}`);
  localStorage.removeItem(`anzio_pin_remember_${name}`);
  // Remove from Firebase too
  if (AnzioSync.ready) {
    AnzioSync.db.ref('pins/' + name).remove();
  }
  showToast('🔓 PIN-ul a fost șters. Acces liber!');
  _showSessionConfirm(name);
}

let _pinAttempts = 0;
const PIN_MAX_ATTEMPTS = 5;

function _showPinChallenge(name, person) {
  const overlay = document.getElementById('confirm-identity-overlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  _pinAttempts = 0;

  overlay.innerHTML = `
    <div class="pin-setup-modal">
      <div style="font-size:2.5rem;margin-bottom:0.5rem;">${person.emoji}</div>
      <h3 class="font-display text-lg font-bold text-amber-300 mb-1">${name}</h3>
      <p class="text-stone-500 text-xs font-mono mb-3">
        Acest profil e protejat cu Ac de Siguranță 🔐<br>Introdu PIN-ul ca să confirmi identitatea:
      </p>
      <div style="margin-bottom:1rem;">
        <input type="password" id="pin-challenge-input" class="pin-input-field" maxlength="4" pattern="[0-9]*" inputmode="numeric" placeholder="••••" autocomplete="off" onkeydown="if(event.key==='Enter')_verifyPin('${name}')">
      </div>
      <div id="pin-error" style="color:#f87171;font-size:0.75rem;font-family:'JetBrains Mono',monospace;margin-bottom:0.5rem;display:none;">PIN incorect!</div>
      <div id="pin-attempts-left" style="color:#78716c;font-size:0.65rem;font-family:'JetBrains Mono',monospace;margin-bottom:0.5rem;"></div>
      <label style="display:flex;align-items:center;gap:0.4rem;cursor:pointer;margin-bottom:0.75rem;justify-content:center;">
        <input type="checkbox" id="pin-remember-checkbox" style="accent-color:#f59e0b;width:1rem;height:1rem;">
        <span style="color:#a8a29e;font-family:'JetBrains Mono',monospace;font-size:0.7rem;">Memorează pe acest dispozitiv (30 zile)</span>
      </label>
      <div style="display:flex;flex-direction:column;gap:0.5rem;align-items:center;">
        <button class="btn-anzio btn-primary text-sm" onclick="_verifyPin('${name}')" style="width:100%;max-width:200px;">
          🔓 Verifică
        </button>
        <button onclick="_switchIdentity()" style="background:none;border:none;color:#57534e;font-family:'JetBrains Mono',monospace;font-size:0.65rem;cursor:pointer;margin-top:0.5rem;">
          Nu sunt ${name} — schimbă identitatea
        </button>
        <p style="color:#57534e;font-size:0.65rem;font-family:'JetBrains Mono',monospace;margin-top:0.3rem;text-align:center;">
          Ai uitat PIN-ul? Contactează-l pe Paul (Admin).
        </p>
      </div>
    </div>`;
  
  setTimeout(() => {
    const input = document.getElementById('pin-challenge-input');
    if (input) input.focus();
  }, 100);
}

async function _verifyPin(name) {
  const input = document.getElementById('pin-challenge-input');
  if (!input) return;
  const pin = input.value.trim();
  // Check PIN from localStorage first, then Firebase as source of truth
  let storedPin = localStorage.getItem(`anzio_pin_${name}`);
  if (!storedPin && AnzioSync.ready) {
    storedPin = await AnzioSync.checkPinFromCloud(name);
  }
  
  if (pin === storedPin) {
    _pinAttempts = 0;
    // Save remember token if checkbox is checked (30 days)
    const rememberCheckbox = document.getElementById('pin-remember-checkbox');
    if (rememberCheckbox && rememberCheckbox.checked) {
      const expiry = Date.now() + 30 * 24 * 60 * 60 * 1000;
      localStorage.setItem(`anzio_pin_remember_${name}`, String(expiry));
    }
    window._anzioSessionValid = true;
    _enforceSession(true);
    const overlay = document.getElementById('confirm-identity-overlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    showToast(`🔓 Benvenuto, ${name}! 🤌`);
    _checkAdminVisibility();
    _showBroadcastBanner();
  } else {
    _pinAttempts++;
    const remaining = PIN_MAX_ATTEMPTS - _pinAttempts;
    const errorEl = document.getElementById('pin-error');
    const attemptsEl = document.getElementById('pin-attempts-left');
    if (errorEl) {
      errorEl.style.display = 'block';
      errorEl.textContent = '❌ PIN incorect! Încearcă din nou.';
    }
    if (attemptsEl) {
      attemptsEl.textContent = remaining > 0 ? `${remaining} încercăr${remaining === 1 ? 'e' : 'i'} rămase` : '';
    }
    if (_pinAttempts >= PIN_MAX_ATTEMPTS) {
      // Lock out — force page reload
      if (errorEl) errorEl.textContent = '🔒 Prea multe încercări! Pagina se va reîncărca.';
      input.disabled = true;
      setTimeout(() => location.reload(), 2000);
      return;
    }
    input.value = '';
    input.focus();
  }
}

function closeUserIdOverlay() {
  const overlay = document.getElementById('user-id-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function getUsername() {
  let name = localStorage.getItem('anzio_username');
  if (!name) {
    showUserIdentification();
    name = localStorage.getItem('anzio_username');
    if (!name) {
      name = 'Agente Anonim';
    }
  }
  return name;
}

// PWA Bottom Nav handler
function pwaNav(mainTab, hqSubTab) {
  switchMainTab(mainTab);
  if (hqSubTab) {
    setTimeout(() => switchHQTab(hqSubTab), 100);
  }
  // Update active state on bottom nav
  document.querySelectorAll('.pwa-nav-btn').forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');
}

// ── ADMIN ZONE (Paul only, password: 482473) ──

const ADMIN_PASSWORD = '482473';
let _adminUnlocked = false;

function _checkAdminVisibility() {
  const user = localStorage.getItem('anzio_username');
  const btn = document.getElementById('admin-tab-btn');
  if (btn) {
    btn.style.display = (user === 'Paul') ? '' : 'none';
  }
}

function _requestAdminAccess() {
  if (_adminUnlocked) {
    switchHQTab('admin');
    _renderAdminPanel();
    return;
  }
  switchHQTab('admin');
  document.getElementById('admin-locked').style.display = '';
  document.getElementById('admin-panel').style.display = 'none';
  const input = document.getElementById('admin-password-input');
  if (input) { input.value = ''; input.focus(); }
  const err = document.getElementById('admin-pw-error');
  if (err) err.style.display = 'none';
}

function _verifyAdminPassword() {
  const input = document.getElementById('admin-password-input');
  if (!input) return;
  const pw = input.value.trim();
  if (pw === ADMIN_PASSWORD) {
    _adminUnlocked = true;
    document.getElementById('admin-locked').style.display = 'none';
    document.getElementById('admin-panel').style.display = '';
    _renderAdminPanel();
    showToast('🛡️ Acces Admin acordat. Benvenuto, Il Professore!');
  } else {
    const err = document.getElementById('admin-pw-error');
    if (err) { err.textContent = '❌ Parolă incorectă!'; err.style.display = ''; }
    input.value = '';
    input.focus();
  }
}

function _renderAdminPanel() {
  _renderAdminStats();
  _renderAdminQuestionnaire();
  _renderAdminProposals();
  _renderAdminBudgetSummary();
  _renderAdminBroadcasts();
  _renderAdminPinManager();
}

function _renderAdminPinManager() {
  const container = document.getElementById('admin-pin-manager');
  if (!container) return;

  const pinCount = PEOPLE.filter(p => localStorage.getItem(`anzio_pin_${p.name}`)).length;

  container.innerHTML = `
    <div style="margin-bottom:0.6rem;display:flex;justify-content:space-between;align-items:center;">
      <span class="text-stone-400 text-xs font-mono">${pinCount} / ${PEOPLE.length} au PIN setat</span>
    </div>` +
    PEOPLE.map(p => {
      const hasPin = !!localStorage.getItem(`anzio_pin_${p.name}`);
      return `
      <div style="background:rgba(41,37,36,0.4);border:1px solid ${hasPin ? 'rgba(245,158,11,0.06)' : 'rgba(120,113,108,0.1)'};border-radius:0.5rem;padding:0.7rem 0.9rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
        <div>
          <span style="font-size:1rem;">${p.emoji}</span>
          <span class="text-stone-200 text-sm font-display font-semibold ml-1">${p.name}</span>
          ${hasPin
            ? '<span class="text-amber-600 text-xs font-mono ml-2">🔐 PIN activ</span>'
            : '<span class="text-stone-600 text-xs font-mono ml-2">— fără PIN</span>'}
        </div>
        ${hasPin
          ? `<button onclick="_adminResetPin('${p.name}')" style="background:rgba(248,113,113,0.1);border:1px solid rgba(248,113,113,0.25);color:#f87171;padding:0.3rem 0.7rem;border-radius:0.4rem;cursor:pointer;font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:600;transition:all 0.2s;" onmouseover="this.style.background='rgba(248,113,113,0.2)'" onmouseout="this.style.background='rgba(248,113,113,0.1)'">
            🔓 Resetează
          </button>`
          : ''}
      </div>`;
    }).join('');
}

function _adminResetPin(name) {
  if (!confirm(`Resetezi PIN-ul lui ${name}?\nVa putea accesa profilul fără PIN până setează unul nou.`)) return;
  localStorage.removeItem(`anzio_pin_${name}`);
  localStorage.removeItem(`anzio_pin_remember_${name}`);
  // Remove from Firebase too
  if (AnzioSync.ready) {
    AnzioSync.db.ref('pins/' + name).remove();
  }
  _renderAdminPinManager();
  _renderAdminStats();
  showToast(`🔓 PIN-ul lui ${name} a fost resetat!`);
}

function _renderAdminStats() {
  const container = document.getElementById('admin-stats');
  if (!container) return;

  const notes = getNotesData();
  const proposals = getPropuneriData();
  const budget = getBudgetData();
  const planner = getPlannerData();
  const questionnaire = (() => { try { return JSON.parse(localStorage.getItem('anzio_questionnaire') || '{}'); } catch { return {}; } })();
  const broadcasts = (() => { try { return JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'); } catch { return []; } })();

  const plannerDays = Object.keys(planner).length;
  const plannerActivities = Object.values(planner).reduce((sum, day) => sum + (Array.isArray(day) ? day.length : 0), 0);
  const budgetTotal = budget.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
  const qCompleted = Object.keys(questionnaire).length;

  const stats = [
    { label: 'Notițe', value: notes.length, icon: '📝', color: 'text-sky-400' },
    { label: 'Propuneri', value: proposals.length, icon: '🎯', color: 'text-amber-400' },
    { label: 'Budget Items', value: budget.length, icon: '💰', color: 'text-emerald-400' },
    { label: 'Budget Total', value: budgetTotal.toFixed(0) + '€', icon: '💶', color: 'text-emerald-400' },
    { label: 'Zile Planificate', value: plannerDays, icon: '📅', color: 'text-purple-400' },
    { label: 'Activități Plan', value: plannerActivities, icon: '🎪', color: 'text-purple-400' },
    { label: 'Chestionare', value: `${qCompleted}/17`, icon: '📋', color: 'text-orange-400' },
    { label: 'Anunțuri', value: broadcasts.length, icon: '📢', color: 'text-red-400' },
  ];

  container.innerHTML = stats.map(s => `
    <div style="background:rgba(41,37,36,0.5);border:1px solid rgba(245,158,11,0.08);border-radius:0.6rem;padding:0.8rem;text-align:center;">
      <div style="font-size:1.3rem;">${s.icon}</div>
      <div class="font-mono text-lg font-bold ${s.color}">${s.value}</div>
      <div class="text-stone-500 text-xs">${s.label}</div>
    </div>
  `).join('');
}

function _renderAdminQuestionnaire() {
  const container = document.getElementById('admin-questionnaire');
  if (!container) return;

  const data = (() => { try { return JSON.parse(localStorage.getItem('anzio_questionnaire') || '{}'); } catch { return {}; } })();
  const names = Object.keys(data);

  if (names.length === 0) {
    container.innerHTML = '<p class="text-stone-600 text-sm font-mono">Niciun chestionar completat încă.</p>';
    return;
  }

  container.innerHTML = names.map(name => {
    const d = data[name];
    const fields = Object.entries(d).filter(([k]) => !['person','family','timestamp'].includes(k));
    const summary = fields.slice(0, 5).map(([k, v]) => {
      const val = Array.isArray(v) ? v.join(', ') : v;
      return `<span class="text-stone-500 text-xs"><strong class="text-stone-400">${k}:</strong> ${val}</span>`;
    }).join(' • ');
    const ts = d.timestamp ? new Date(d.timestamp).toLocaleDateString('ro-RO') : '—';
    return `
      <div style="background:rgba(41,37,36,0.4);border:1px solid rgba(245,158,11,0.06);border-radius:0.5rem;padding:0.7rem 0.9rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.3rem;">
          <span class="font-display text-sm font-bold text-stone-200">${name}</span>
          <span class="text-stone-600 text-xs font-mono">${ts}</span>
        </div>
        <div style="line-height:1.6;">${summary}${fields.length > 5 ? ` <em class="text-stone-600 text-xs">+${fields.length - 5} mai multe</em>` : ''}</div>
        <button class="text-xs text-amber-500 mt-1" style="background:none;border:none;cursor:pointer;font-family:'JetBrains Mono',monospace;" onclick="_adminViewFullQuestionnaire('${name}')">👁️ Vezi tot</button>
      </div>`;
  }).join('');
}

function _adminViewFullQuestionnaire(name) {
  const data = (() => { try { return JSON.parse(localStorage.getItem('anzio_questionnaire') || '{}'); } catch { return {}; } })();
  const d = data[name];
  if (!d) return;

  const details = Object.entries(d).map(([k, v]) => {
    const val = Array.isArray(v) ? v.join(', ') : v;
    return `<div style="margin-bottom:0.4rem;"><strong class="text-amber-400/70 text-xs">${k}:</strong> <span class="text-stone-300 text-sm">${val}</span></div>`;
  }).join('');

  // Simple modal
  let modal = document.getElementById('admin-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'admin-detail-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(12,10,9,0.92);display:flex;align-items:center;justify-content:center;padding:1rem;';
    document.body.appendChild(modal);
  }
  modal.style.display = 'flex';

  modal.innerHTML = `
    <div style="background:rgba(28,25,23,0.98);border:1px solid rgba(245,158,11,0.2);border-radius:1rem;padding:1.5rem;max-width:500px;width:100%;max-height:80vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <h3 class="font-display text-lg font-bold text-amber-300">📋 Dossier: ${name}</h3>
        <button onclick="document.getElementById('admin-detail-modal').style.display='none'" style="background:none;border:none;color:#78716c;font-size:1.5rem;cursor:pointer;">✕</button>
      </div>
      ${details}
    </div>`;
}

function _renderAdminProposals() {
  const container = document.getElementById('admin-proposals');
  if (!container) return;

  const proposals = getPropuneriData();

  if (proposals.length === 0) {
    container.innerHTML = '<p class="text-stone-600 text-sm font-mono">Nicio propunere încă.</p>';
    return;
  }

  container.innerHTML = proposals.map((p, i) => {
    const votesFor = (p.votes && p.votes.for) ? p.votes.for.length : 0;
    const votesAgainst = (p.votes && p.votes.against) ? p.votes.against.length : 0;
    return `
      <div style="background:rgba(41,37,36,0.4);border:1px solid rgba(245,158,11,0.06);border-radius:0.5rem;padding:0.7rem 0.9rem;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="text-stone-200 text-sm">${p.text || p.title || '—'}</span>
          <span class="text-stone-600 text-xs font-mono ml-2">de ${p.user || '?'}</span>
          <span class="text-emerald-500 text-xs ml-2">👍${votesFor}</span>
          <span class="text-red-400 text-xs ml-1">👎${votesAgainst}</span>
        </div>
        <button onclick="_adminDeleteProposal(${i})" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:0.8rem;" title="Șterge">🗑️</button>
      </div>`;
  }).join('');
}

function _adminDeleteProposal(index) {
  if (!confirm('Ștergi această propunere?')) return;
  const data = getPropuneriData();
  data.splice(index, 1);
  savePropuneriData(data);
  _renderAdminProposals();
  _renderAdminStats();
  showToast('🗑️ Propunere ștearsă.');
}

function _renderAdminBudgetSummary() {
  const container = document.getElementById('admin-budget-summary');
  if (!container) return;

  const budget = getBudgetData();

  if (budget.length === 0) {
    container.innerHTML = '<p class="text-stone-600 text-sm font-mono">Nicio intrare în budget.</p>';
    return;
  }

  // Group by category
  const byCategory = {};
  budget.forEach(e => {
    const cat = e.category || 'Altele';
    if (!byCategory[cat]) byCategory[cat] = { total: 0, count: 0 };
    byCategory[cat].total += parseFloat(e.amount) || 0;
    byCategory[cat].count++;
  });

  const total = budget.reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);

  let html = `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">`;
  Object.entries(byCategory).forEach(([cat, data]) => {
    html += `
      <div style="background:rgba(41,37,36,0.4);border:1px solid rgba(245,158,11,0.06);border-radius:0.5rem;padding:0.6rem;text-align:center;">
        <div class="text-stone-400 text-xs">${cat}</div>
        <div class="font-mono text-sm font-bold text-emerald-400">${data.total.toFixed(2)}€</div>
        <div class="text-stone-600 text-xs">${data.count} intrări</div>
      </div>`;
  });
  html += `</div>`;
  html += `<div style="text-align:center;padding:0.5rem;background:rgba(16,185,129,0.08);border-radius:0.5rem;border:1px solid rgba(16,185,129,0.15);">
    <span class="text-stone-400 text-sm">Total General: </span>
    <span class="font-mono text-lg font-bold text-emerald-400">${total.toFixed(2)} €</span>
    <span class="text-stone-500 text-xs font-mono ml-2">(${(total * 5.0941).toFixed(0)} RON)</span>
  </div>`;

  container.innerHTML = html;
}

function _adminBroadcast() {
  const input = document.getElementById('admin-broadcast-input');
  if (!input || !input.value.trim()) return;

  const broadcasts = (() => { try { return JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'); } catch { return []; } })();
  broadcasts.unshift({
    text: input.value.trim(),
    date: new Date().toISOString(),
    by: 'Paul (Admin)',
  });
  localStorage.setItem('anzio_admin_broadcasts', JSON.stringify(broadcasts));

  input.value = '';
  _renderAdminBroadcasts();
  _renderAdminStats();
  showToast('📢 Anunț trimis!');
}

function _renderAdminBroadcasts() {
  const container = document.getElementById('admin-broadcasts');
  if (!container) return;

  const broadcasts = (() => { try { return JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'); } catch { return []; } })();

  if (broadcasts.length === 0) {
    container.innerHTML = '<p class="text-stone-600 text-sm font-mono">Niciun anunț încă.</p>';
    return;
  }

  container.innerHTML = broadcasts.slice(0, 10).map((b, i) => {
    const d = new Date(b.date).toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    return `
      <div style="background:rgba(41,37,36,0.4);border:1px solid rgba(248,113,113,0.08);border-radius:0.5rem;padding:0.6rem 0.8rem;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="text-stone-300 text-sm">${b.text}</span>
          <span class="text-stone-600 text-xs font-mono ml-2">${d}</span>
        </div>
        <button onclick="_adminDeleteBroadcast(${i})" style="background:none;border:none;color:#78716c;cursor:pointer;font-size:0.75rem;">✕</button>
      </div>`;
  }).join('');
}

function _adminDeleteBroadcast(index) {
  const data = (() => { try { return JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'); } catch { return []; } })();
  data.splice(index, 1);
  localStorage.setItem('anzio_admin_broadcasts', JSON.stringify(data));
  _renderAdminBroadcasts();
  _renderAdminStats();
}

function _adminExportAll() {
  const allData = {
    planner: getPlannerData(),
    notes: getNotesData(),
    propuneri: getPropuneriData(),
    budget: getBudgetData(),
    checklist: getChecklistData(),
    questionnaire: JSON.parse(localStorage.getItem('anzio_questionnaire') || '{}'),
    broadcasts: JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'),
    exported: new Date().toISOString(),
  };
  _downloadJSON(allData, 'anzio-all-data');
}

function _adminExportQuestionnaire() {
  const data = JSON.parse(localStorage.getItem('anzio_questionnaire') || '{}');
  _downloadJSON(data, 'anzio-questionnaire');
}

function _adminExportBudget() {
  const data = getBudgetData();
  _downloadJSON(data, 'anzio-budget');
}

function _adminExportNotes() {
  const data = getNotesData();
  _downloadJSON(data, 'anzio-notes');
}

function _downloadJSON(data, prefix) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${prefix}_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📦 Export descărcat!');
}

function _adminClearSection(key, label) {
  if (!confirm(`⚠️ Sigur vrei să ștergi TOATE datele din "${label}"?\nAceastă acțiune e ireversibilă!`)) return;
  if (!confirm(`🔴 ULTIMA CONFIRMARE: Ștergi ${label}? Toate datele se pierd definitiv.`)) return;
  localStorage.removeItem(key);
  _renderAdminPanel();
  showToast(`🗑️ ${label} — date șterse complet.`);
}

// Show latest broadcast banner to all users
function _showBroadcastBanner() {
  const broadcasts = (() => { try { return JSON.parse(localStorage.getItem('anzio_admin_broadcasts') || '[]'); } catch { return []; } })();
  if (broadcasts.length === 0) return;
  
  const latest = broadcasts[0];
  const dismissed = localStorage.getItem('anzio_broadcast_dismissed');
  if (dismissed === latest.date) return; // already seen

  // Create banner
  let banner = document.getElementById('broadcast-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'broadcast-banner';
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:95;background:linear-gradient(135deg,rgba(245,158,11,0.15),rgba(248,113,113,0.1));border-bottom:1px solid rgba(245,158,11,0.2);padding:0.6rem 1rem;display:flex;align-items:center;justify-content:center;gap:0.5rem;backdrop-filter:blur(10px);';
    document.body.appendChild(banner);
    // Push body content down
    document.body.style.paddingTop = '2.8rem';
  }

  const d = new Date(latest.date).toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  banner.innerHTML = `
    <span style="font-size:0.85rem;">📢</span>
    <span style="color:#fbbf24;font-size:0.8rem;font-family:'DM Sans',sans-serif;">${latest.text}</span>
    <span style="color:#78716c;font-size:0.6rem;font-family:'JetBrains Mono',monospace;margin-left:0.3rem;">${d}</span>
    <button onclick="_dismissBroadcast('${latest.date.replace(/'/g, "\\'")}')" style="background:none;border:none;color:#78716c;cursor:pointer;font-size:1rem;margin-left:0.5rem;">✕</button>
  `;
}

function _dismissBroadcast(date) {
  localStorage.setItem('anzio_broadcast_dismissed', date);
  const banner = document.getElementById('broadcast-banner');
  if (banner) banner.remove();
  document.body.style.paddingTop = '';
}

function addNote() {
  const input = document.getElementById('note-input');
  if (!input || !input.value.trim()) return;

  const author = getUsername();
  const notes = getNotesData();
  notes.unshift({
    id: Date.now(),
    text: input.value.trim(),
    author: author,
    time: new Date().toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    votes: { love: 0, up: 0, down: 0 },
    voters: {}
  });
  saveNotesData(notes);
  input.value = '';
  renderNotes();
}

function removeNote(index) {
  if (!checkDeletePassword()) return;
  const notes = getNotesData();
  notes.splice(index, 1);
  saveNotesData(notes);
  renderNotes();
}

function voteNote(noteId, type) {
  const user = getUsername();
  const notes = getNotesData();
  const note = notes.find(n => n.id === noteId);
  if (!note) return;

  // Initialize voters if missing (backward compat)
  if (!note.voters) note.voters = {};
  if (!note.votes) note.votes = { love: 0, up: 0, down: 0 };

  const prevVote = note.voters[user];
  if (prevVote === type) {
    // Toggle off
    note.votes[type]--;
    delete note.voters[user];
  } else {
    // Remove previous vote if any
    if (prevVote) note.votes[prevVote]--;
    // Add new vote
    note.votes[type]++;
    note.voters[user] = type;
  }

  saveNotesData(notes);
  renderNotes();
}

function getNoteScore(note) {
  if (!note.votes) return 0;
  return (note.votes.love || 0) * 2 + (note.votes.up || 0) - (note.votes.down || 0);
}

function renderNotes() {
  const list = document.getElementById('notes-list');
  const empty = document.getElementById('notes-empty');
  if (!list) return;

  const notes = getNotesData();
  if (notes.length === 0) {
    list.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  // Sort: highest score first, then newest
  const sorted = [...notes].sort((a, b) => {
    const diff = getNoteScore(b) - getNoteScore(a);
    return diff !== 0 ? diff : (b.id || 0) - (a.id || 0);
  });

  const user = localStorage.getItem('anzio_username') || '';

  list.innerHTML = sorted.map((note) => {
    const origIdx = notes.findIndex(n => n.id === note.id);
    const v = note.votes || { love: 0, up: 0, down: 0 };
    const voters = note.voters || {};
    const myVote = voters[user] || '';
    return `<div class="hq-note-card">
      <div class="hq-note-header">
        <span class="hq-note-author">${escapeHtml(note.author || '?')}</span>
        <span class="hq-note-time">${note.time || ''}</span>
      </div>
      <div class="hq-note-text">${escapeHtml(note.text)}</div>
      <div class="hq-vote-row">
        <button class="hq-vote-btn${myVote==='love'?' active-love':''}" onclick="voteNote(${note.id},'love')">❤️ ${v.love||''}</button>
        <button class="hq-vote-btn${myVote==='up'?' active-up':''}" onclick="voteNote(${note.id},'up')">👍 ${v.up||''}</button>
        <button class="hq-vote-btn${myVote==='down'?' active-down':''}" onclick="voteNote(${note.id},'down')">👎 ${v.down||''}</button>
        <button class="hq-note-del" onclick="removeNote(${origIdx})" title="Șterge">🗑️</button>
      </div>
    </div>`;
  }).join('');
}

// ── CHECKLIST ──

function getChecklistData() {
  try { return JSON.parse(localStorage.getItem('anzio_checklist') || '{}'); } catch { return {}; }
}

function saveChecklistData(data) {
  localStorage.setItem('anzio_checklist', JSON.stringify(data));
  AnzioSync.push('checklist', data);
}

function toggleChecklistItem(index) {
  const data = getChecklistData();
  data[index] = !data[index];
  saveChecklistData(data);
  renderChecklist();
}

function renderChecklist() {
  const container = document.getElementById('checklist-container');
  if (!container) return;
  const data = getChecklistData();

  container.innerHTML = CHECKLIST_ITEMS.map((item, idx) => {
    const checked = data[idx] ? 'checked' : '';
    return `<label class="checklist-item ${checked}" onclick="toggleChecklistItem(${idx})">
      <input type="checkbox" ${checked} tabindex="-1" style="pointer-events:none;">
      <span>${item}</span>
    </label>`;
  }).join('');
}

// ── PROPUNERI "TAMPITE" ──

function getPropuneriData() {
  try { return JSON.parse(localStorage.getItem('anzio_propuneri') || '[]'); } catch { return []; }
}

function savePropuneriData(data) {
  localStorage.setItem('anzio_propuneri', JSON.stringify(data));
  AnzioSync.push('propuneri', data);
}

function addPropunere(text, category, dayLabel) {
  const author = getUsername();
  const propuneri = getPropuneriData();
  // Check for exact same text + author + day + category (true duplicate)
  const existingIdx = propuneri.findIndex(p => p.text === text && p.author === author && p.day === (dayLabel || '') && p.category === (category || ''));
  if (existingIdx !== -1) {
    if (!confirm('⚠️ Ai deja propunerea asta!\n\n„' + text + '"\n\nVrei să o actualizezi? (voturile se păstrează)')) {
      return;
    }
    propuneri[existingIdx].time = new Date().toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    savePropuneriData(propuneri);
    showToast('🔄 Propunere actualizată! Voturile rămân.');
    return;
  }
  propuneri.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    text: text,
    category: category || '',
    day: dayLabel || '',
    author: author,
    time: new Date().toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    votes: { love: 0, up: 0, down: 0 },
    voters: {}
  });
  savePropuneriData(propuneri);
  showToast('🤡 Propunere salvată! Te-ai făcut de cacao public.');
}

function addPropunereManual() {
  const input = document.getElementById('propunere-input');
  if (!input || !input.value.trim()) return;
  addPropunere(input.value.trim(), 'manual', '');
  input.value = '';
  renderPropuneri();
}

function removePropunere(propId) {
  if (!checkDeletePassword()) {
    const funnyMessages = [
      'Ha Ha Hoooooooo... tu chiar credeai că faci ce vrei? 🤡',
      'Nice try! Propunerea rămâne. PE VECI. 😈',
      'Ctrl+Z nu funcționează aici, amico! 🇮🇹',
      'Ștergerea e un mit, ca și dieta la all-inclusive. 🍝',
      'Acest buton e doar de decor. Ca tine la plajă. 🏖️',
      'Nope! Odată propus, mereu expus! 🤣',
      'Hahahaha! Credeai că scapi? La Anzio nu se uită nimic! 🌊'
    ];
    showToast(funnyMessages[Math.floor(Math.random() * funnyMessages.length)]);
    return;
  }
  const propuneri = getPropuneriData();
  const idx = propuneri.findIndex(p => p.id === propId);
  if (idx !== -1) {
    propuneri.splice(idx, 1);
    savePropuneriData(propuneri);
    renderPropuneri();
    showToast('🗑️ Propunere ștearsă!');
  }
}

function votePropunere(propId, type) {
  const user = getUsername();
  const propuneri = getPropuneriData();
  const prop = propuneri.find(p => p.id === propId);
  if (!prop) return;

  if (!prop.voters) prop.voters = {};
  if (!prop.votes) prop.votes = { love: 0, up: 0, down: 0 };

  const prevVote = prop.voters[user];
  if (prevVote === type) {
    prop.votes[type]--;
    delete prop.voters[user];
  } else {
    if (prevVote) prop.votes[prevVote]--;
    prop.votes[type]++;
    prop.voters[user] = type;
  }

  savePropuneriData(propuneri);
  renderPropuneri();
}

function getPropunereScore(p) {
  if (!p.votes) return 0;
  return (p.votes.love || 0) * 2 + (p.votes.up || 0) - (p.votes.down || 0);
}

function renderPropuneri() {
  const list = document.getElementById('propuneri-list');
  const empty = document.getElementById('propuneri-empty');
  if (!list) return;

  const propuneri = getPropuneriData();
  if (propuneri.length === 0) {
    list.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  const catIcons = { activities: '🏖️', menu: '🍝', wakeup: '⏰', transport: '🚗', manual: '💡' };

  // Group by day
  const grouped = {};
  const noDay = [];
  propuneri.forEach(p => {
    if (p.day) {
      if (!grouped[p.day]) grouped[p.day] = [];
      grouped[p.day].push(p);
    } else {
      noDay.push(p);
    }
  });

  // Sort day keys by number extracted from label
  const dayKeys = Object.keys(grouped).sort((a, b) => {
    const na = parseInt(a) || 0;
    const nb = parseInt(b) || 0;
    return na - nb;
  });

  let html = '<div class="propuneri-summary">';
  html += '<div class="text-stone-400 text-xs font-mono mb-3">📊 Sumar propuneri — click pe o zi pentru detalii</div>';

  dayKeys.forEach(day => {
    const items = grouped[day];
    const totalScore = items.reduce((s, p) => s + getPropunereScore(p), 0);
    const authors = [...new Set(items.map(p => p.author || '?'))];
    const topItem = [...items].sort((a, b) => getPropunereScore(b) - getPropunereScore(a))[0];
    html += `<div class="propuneri-summary-card" onclick="openPropuneriPopup('${escapeHtml(day)}')">
      <div class="propuneri-summary-header">
        <span class="propuneri-summary-day">📆 ${escapeHtml(day)}</span>
        <span class="propuneri-summary-count">${items.length} propuner${items.length === 1 ? 'e' : 'i'}</span>
      </div>
      <div class="propuneri-summary-meta">
        <span>👥 ${authors.join(', ')}</span>
        <span>⭐ Scor total: ${totalScore}</span>
      </div>
      <div class="propuneri-summary-preview">🏆 Top: „${escapeHtml((topItem.text || '').substring(0, 50))}${topItem.text.length > 50 ? '...' : ''}"</div>
    </div>`;
  });

  if (noDay.length > 0) {
    const totalScore = noDay.reduce((s, p) => s + getPropunereScore(p), 0);
    html += `<div class="propuneri-summary-card" onclick="openPropuneriPopup('')">
      <div class="propuneri-summary-header">
        <span class="propuneri-summary-day">💡 Propuneri libere</span>
        <span class="propuneri-summary-count">${noDay.length} propuner${noDay.length === 1 ? 'e' : 'i'}</span>
      </div>
      <div class="propuneri-summary-meta">
        <span>⭐ Scor total: ${totalScore}</span>
      </div>
    </div>`;
  }

  html += '</div>';
  list.innerHTML = html;
}

function openPropuneriPopup(dayFilter) {
  const propuneri = getPropuneriData();
  const filtered = dayFilter
    ? propuneri.filter(p => p.day === dayFilter)
    : propuneri.filter(p => !p.day);

  const sorted = [...filtered].sort((a, b) => {
    const diff = getPropunereScore(b) - getPropunereScore(a);
    return diff !== 0 ? diff : (b.id || 0) - (a.id || 0);
  });

  const user = localStorage.getItem('anzio_username') || '';
  const catIcons = { activities: '🏖️', menu: '🍝', wakeup: '⏰', transport: '🚗', manual: '💡' };
  const title = dayFilter ? `📆 ${dayFilter} — Propuneri` : '💡 Propuneri libere';

  const cardsHtml = sorted.map(prop => {
    const v = prop.votes || { love: 0, up: 0, down: 0 };
    const voters = prop.voters || {};
    const myVote = voters[user] || '';
    const catIcon = catIcons[prop.category] || '💡';
    const catTag = prop.category ? `<span class="hq-card-tag">${catIcon} ${prop.category}</span>` : '';
    return `<div class="hq-note-card">
      <div class="hq-note-header">
        <span class="hq-note-author">${escapeHtml(prop.author || '?')}</span>
        <span class="hq-note-time">${prop.time || ''}</span>
      </div>
      <div class="hq-note-text" style="font-size:1rem;">${escapeHtml(prop.text)}</div>
      <div style="margin-bottom:0.4rem;">${catTag}</div>
      <div class="hq-vote-row">
        <button class="hq-vote-btn${myVote==='love'?' active-love':''}" onclick="votePropunere(${prop.id},'love');openPropuneriPopup('${escapeHtml(dayFilter)}')">❤️ ${v.love||''}</button>
        <button class="hq-vote-btn${myVote==='up'?' active-up':''}" onclick="votePropunere(${prop.id},'up');openPropuneriPopup('${escapeHtml(dayFilter)}')">👍 ${v.up||''}</button>
        <button class="hq-vote-btn${myVote==='down'?' active-down':''}" onclick="votePropunere(${prop.id},'down');openPropuneriPopup('${escapeHtml(dayFilter)}')">👎 ${v.down||''}</button>
        <button class="hq-note-del" onclick="removePropunere(${prop.id})" title="Șterge">🗑️</button>
      </div>
    </div>`;
  }).join('');

  // Create or get popup overlay
  let overlay = document.getElementById('propuneri-popup-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'propuneri-popup-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="propuneri-popup-content" onclick="event.stopPropagation()">
      <div class="propuneri-popup-header">
        <h2 class="font-display text-xl font-bold text-amber-300">${title}</h2>
        <button class="propuneri-popup-close" onclick="closePropuneriPopup()">✕</button>
      </div>
      <div class="propuneri-popup-body">
        ${cardsHtml || '<div class="text-center text-stone-500 py-8 font-mono">Nicio propunere pentru această zi 🤷</div>'}
      </div>
    </div>`;

  overlay.classList.add('active');
  overlay.onclick = closePropuneriPopup;
  document.body.style.overflow = 'hidden';
}

function closePropuneriPopup() {
  const overlay = document.getElementById('propuneri-popup-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  renderPropuneri();
}

function savePlannerItemToPropuneri(date, category, index) {
  const data = getPlannerData();
  const dayData = data[date];
  if (!dayData || !dayData[category] || !dayData[category][index]) return;
  const item = dayData[category][index];
  const dayObj = HQ_TRIP_DAYS.find(d => d.date === date);
  const dayLabel = dayObj ? `${dayObj.day} Iun` : date;
  addPropunere(item, category, dayLabel);
  renderPlannerDay();
}

function saveAllPlannerToPropuneri() {
  const data = getPlannerData();
  const dayData = data[currentPlannerDay];
  if (!dayData) {
    showToast('📋 Ziua asta e goală — adaugă ceva întâi!');
    return;
  }
  const dayObj = HQ_TRIP_DAYS.find(d => d.date === currentPlannerDay);
  const dayLabel = dayObj ? `${dayObj.day} Iun` : currentPlannerDay;
  let count = 0;
  PLANNER_CATEGORIES.forEach(cat => {
    const items = dayData[cat.key] || [];
    items.forEach(item => {
      addPropunere(item, cat.key, dayLabel);
      count++;
    });
  });
  if (count === 0) {
    showToast('📋 Niciun item de salvat pentru ziua asta!');
  } else {
    showToast(`🤡 ${count} propuneri trimise din ${dayLabel}! Acum toată lumea știe.`);
  }
  renderPropuneri();
  renderPlannerDay();
}

// ─── BUDGET / CÂT NE-A COSTAT ──────────────────────────────

const BUDGET_CATEGORIES = {
  cazare:      { icon: '🏠', label: 'Cazare / Accommodation' },
  transport:   { icon: '🚗', label: 'Transport / Trasporti' },
  mancare:     { icon: '🍝', label: 'Mâncare / Cibo' },
  bauturi:     { icon: '🍷', label: 'Băuturi / Bevande' },
  activitati:  { icon: '🏖️', label: 'Activități / Attività' },
  cumparaturi: { icon: '🛒', label: 'Cumpărături / Shopping' },
  sanatate:    { icon: '💊', label: 'Sănătate / Salute' },
  diverse:     { icon: '📦', label: 'Diverse / Varie' }
};

function getBudgetData() {
  try { return JSON.parse(localStorage.getItem('anzio_budget') || '[]'); } catch { return []; }
}

function saveBudgetData(data) {
  localStorage.setItem('anzio_budget', JSON.stringify(data));
  AnzioSync.push('budget', data);
}

const BUDGET_RATE_EUR = 5.0941; // BNR: 1 EUR = 5.0941 LEI
const BUDGET_RATE_GBP = 5.8664; // BNR: 1 GBP = 5.8664 LEI

function getBudgetExchangeRate() {
  return BUDGET_RATE_EUR;
}

function addBudgetItem() {
  const catEl = document.getElementById('budget-category');
  const descEl = document.getElementById('budget-desc');
  const amountEl = document.getElementById('budget-amount');
  const currEl = document.getElementById('budget-currency');
  if (!catEl || !descEl || !amountEl || !currEl) return;

  const category = catEl.value;
  const desc = descEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const currency = currEl.value;

  if (!category) { showToast('⚠️ Alege o categorie!'); return; }
  if (!desc) { showToast('⚠️ Scrie o descriere!'); return; }
  if (!amount || amount <= 0) { showToast('⚠️ Introdu o sumă validă!'); return; }

  const author = getUsername();
  const budget = getBudgetData();
  budget.push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    category,
    desc,
    amount,
    currency,
    author,
    time: new Date().toLocaleString('ro-RO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  });
  saveBudgetData(budget);

  // Clear inputs
  descEl.value = '';
  amountEl.value = '';
  showToast(`💰 +${amount.toFixed(2)} ${currency} — ${desc}`);
  renderBudget();
}

function removeBudgetItem(itemId) {
  if (!checkDeletePassword()) return;
  const budget = getBudgetData();
  const idx = budget.findIndex(b => b.id === itemId);
  if (idx !== -1) {
    budget.splice(idx, 1);
    saveBudgetData(budget);
    renderBudget();
    showToast('🗑️ Cheltuială ștearsă!');
  }
}

function clearAllBudget() {
  if (!checkDeletePassword()) return;
  if (confirm('Sigur vrei să ștergi TOT bugetul? Toate cheltuielile vor dispărea!')) {
    saveBudgetData([]);
    renderBudget();
    showToast('🗑️ Buget resetat!');
  }
}

function renderBudget() {
  const container = document.getElementById('budget-breakdown');
  const empty = document.getElementById('budget-empty');
  if (!container) return;

  const budget = getBudgetData();
  const rate = getBudgetExchangeRate();

  if (budget.length === 0) {
    container.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  // Group by category
  const grouped = {};
  budget.forEach(item => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });

  // Convert everything to LEI for totals
  function toLei(amount, currency) {
    if (currency === 'EUR') return amount * BUDGET_RATE_EUR;
    if (currency === 'GBP') return amount * BUDGET_RATE_GBP;
    return amount;
  }
  function toEur(lei) { return lei / BUDGET_RATE_EUR; }
  function toGbp(lei) { return lei / BUDGET_RATE_GBP; }

  let grandTotalLei = 0;
  let html = '';

  // Sort categories by BUDGET_CATEGORIES order
  const catOrder = Object.keys(BUDGET_CATEGORIES);
  const sortedCats = Object.keys(grouped).sort((a, b) => catOrder.indexOf(a) - catOrder.indexOf(b));

  sortedCats.forEach(catKey => {
    const items = grouped[catKey];
    const catInfo = BUDGET_CATEGORIES[catKey] || { icon: '📦', label: catKey };
    let catTotalLei = 0;

    const itemsHtml = items.map(item => {
      const lei = toLei(item.amount, item.currency);
      catTotalLei += lei;
      let displayAmount;
      if (item.currency === 'EUR') {
        displayAmount = `€${item.amount.toFixed(2)} <span style="color:#78716c;font-size:0.7rem;">(${lei.toFixed(0)} LEI)</span>`;
      } else if (item.currency === 'GBP') {
        displayAmount = `£${item.amount.toFixed(2)} <span style="color:#78716c;font-size:0.7rem;">(${lei.toFixed(0)} LEI)</span>`;
      } else {
        displayAmount = `${item.amount.toFixed(2)} LEI <span style="color:#78716c;font-size:0.7rem;">(€${toEur(lei).toFixed(2)})</span>`;
      }
      return `<div class="budget-item">
        <div class="budget-item-left">
          <span class="budget-item-desc">${escapeHtml(item.desc)}</span>
          <span class="budget-item-meta">${escapeHtml(item.author || '?')} • ${item.time || ''}</span>
        </div>
        <span class="budget-item-amount">${displayAmount}</span>
        <button class="budget-item-del" onclick="removeBudgetItem(${item.id})" title="Șterge">✕</button>
      </div>`;
    }).join('');

    grandTotalLei += catTotalLei;

    html += `<div class="budget-category-section">
      <div class="budget-cat-header">
        <span class="budget-cat-title">${catInfo.icon} ${catInfo.label}</span>
        <span class="budget-cat-subtotal">${catTotalLei.toFixed(0)} LEI &nbsp;|&nbsp; €${toEur(catTotalLei).toFixed(2)} &nbsp;|&nbsp; £${toGbp(catTotalLei).toFixed(2)}</span>
      </div>
      ${itemsHtml}
    </div>`;
  });

  // Grand total
  const perPerson = grandTotalLei / 17;
  html += `<div class="budget-total-bar">
    <div>
      <div class="budget-total-label">💰 TOTAL GENERAL</div>
      <div class="budget-total-secondary">${budget.length} cheltuiel${budget.length === 1 ? 'ă' : 'i'} • ${sortedCats.length} categori${sortedCats.length === 1 ? 'e' : 'i'}</div>
    </div>
    <div class="budget-per-person">
      <div class="budget-total-amount">${grandTotalLei.toFixed(0)} LEI &nbsp;|&nbsp; €${toEur(grandTotalLei).toFixed(2)} &nbsp;|&nbsp; £${toGbp(grandTotalLei).toFixed(2)}</div>
      <div class="budget-total-secondary">~${perPerson.toFixed(0)} LEI / pers &nbsp;|&nbsp; ~€${toEur(perPerson).toFixed(2)} &nbsp;|&nbsp; ~£${toGbp(perPerson).toFixed(2)}</div>
    </div>
  </div>`;

  container.innerHTML = html;
}

function exportBudgetWhatsApp() {
  const budget = getBudgetData();
  const rate = getBudgetExchangeRate();
  if (budget.length === 0) {
    showToast('💰 Bugetul e gol — adaugă cheltuieli întâi!');
    return;
  }

  function toLei(amount, currency) {
    if (currency === 'EUR') return amount * BUDGET_RATE_EUR;
    if (currency === 'GBP') return amount * BUDGET_RATE_GBP;
    return amount;
  }

  let text = '💰 BUGET ANZIO 2026\n━━━━━━━━━━━━━━━━━━━\n';
  const grouped = {};
  budget.forEach(item => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });

  let grandTotal = 0;
  Object.keys(grouped).forEach(catKey => {
    const items = grouped[catKey];
    const catInfo = BUDGET_CATEGORIES[catKey] || { icon: '📦', label: catKey };
    let catTotal = 0;
    text += `\n${catInfo.icon} ${catInfo.label}\n`;
    items.forEach(item => {
      const lei = toLei(item.amount, item.currency);
      catTotal += lei;
      text += `  • ${item.desc}: ${item.amount.toFixed(2)} ${item.currency}\n`;
    });
    grandTotal += catTotal;
    text += `  ▸ Subtotal: ${catTotal.toFixed(0)} LEI | €${(catTotal / BUDGET_RATE_EUR).toFixed(2)} | £${(catTotal / BUDGET_RATE_GBP).toFixed(2)}\n`;
  });

  text += `\n━━━━━━━━━━━━━━━━━━━\n💰 TOTAL: ${grandTotal.toFixed(0)} LEI | €${(grandTotal / BUDGET_RATE_EUR).toFixed(2)} | £${(grandTotal / BUDGET_RATE_GBP).toFixed(2)}`;
  text += `\n👤 Per persoană: ~${(grandTotal / 17).toFixed(0)} LEI | ~€${(grandTotal / 17 / BUDGET_RATE_EUR).toFixed(2)} | ~£${(grandTotal / 17 / BUDGET_RATE_GBP).toFixed(2)}`;
  text += '\n\n🔗 anzio.lioran.org';

  navigator.clipboard.writeText(text).then(() => {
    showToast('📋 Buget copiat! Trimite-l pe WhatsApp.');
  }).catch(() => {
    showToast('⚠️ Nu s-a putut copia...');
  });
}

// ─── SURVIVAL CALCULATOR ──────────────────────────────────

function updateSurvival() {
  const wine = parseInt(document.getElementById('slider-wine').value);
  const espresso = parseInt(document.getElementById('slider-espresso').value);
  const sleep = parseInt(document.getElementById('slider-sleep').value);
  const sea = parseInt(document.getElementById('slider-sea').value);
  const pasta = parseInt(document.getElementById('slider-pasta').value);

  // Update displays
  document.getElementById('val-wine').textContent = wine;
  document.getElementById('val-espresso').textContent = espresso;
  document.getElementById('val-sleep').textContent = sleep;
  document.getElementById('val-sea').textContent = sea;
  document.getElementById('val-pasta').textContent = pasta;

  // ── Calculate survival score ──
  // Base: 35. Each slider adds/subtracts significantly.
  // Table-based = predictable, dramatic, each slider matters.
  let score = 35;

  // Wine (0-10): sweet spot 2-3, 0 is suspicious, 7+ is disaster
  const wineScores = [-8, 5, 14, 16, 10, 3, -6, -16, -28, -38, -48];
  score += wineScores[Math.min(wine, 10)] ?? -48;

  // Espresso (0-10): sweet spot 2-4, zero = catastrophe, 7+ = cardiac
  const espressoScores = [-28, -10, 16, 16, 14, 6, -4, -16, -28, -38, -46];
  score += espressoScores[Math.min(espresso, 10)] ?? -46;

  // Sleep (0-12): sweet spot 7-8, below 3 = zombie mode
  const sleepScores = [-42, -35, -28, -18, -10, -2, 10, 18, 16, 10, 6, 3, 2];
  score += sleepScores[Math.min(sleep, 12)] ?? 2;

  // Sea (0-6): sweet spot 2-4, 0 = why are you at the coast?
  const seaScores = [-8, 4, 12, 16, 12, 4, -6];
  score += seaScores[Math.min(sea, 6)] ?? -6;

  // Pasta (0-8): sweet spot 2-3, zero = crime, 7+ = food coma
  const pastaScores = [-18, -4, 14, 18, 10, -4, -14, -26, -38];
  score += pastaScores[Math.min(pasta, 8)] ?? -38;

  // Combo bonuses/penalties
  if (wine > 4 && sleep < 5) score -= 8;   // hangover + no sleep
  if (espresso > 5 && sleep < 4) score -= 10; // caffeine + insomnia
  if (wine === 0 && pasta === 0) score -= 10;  // why are you in Italy?
  if (espresso >= 2 && espresso <= 4 && sleep >= 6 && pasta >= 2) score += 5; // balanced life

  // Clamp
  score = Math.max(3, Math.min(99, score));

  // Update gauge
  const pctEl = document.getElementById('survival-pct');
  const circle = document.getElementById('gauge-circle');
  const circumference = 2 * Math.PI * 76; // 477.5
  const offset = circumference - (score / 100) * circumference;

  circle.style.strokeDashoffset = offset;
  pctEl.textContent = `${Math.round(score)}%`;

  // Color based on score
  let gaugeColor, textColor;
  if (score >= 70) { gaugeColor = '#22c55e'; textColor = 'text-emerald-400'; }
  else if (score >= 50) { gaugeColor = '#eab308'; textColor = 'text-yellow-400'; }
  else if (score >= 30) { gaugeColor = '#f97316'; textColor = 'text-orange-400'; }
  else { gaugeColor = '#ef4444'; textColor = 'text-red-400'; }

  circle.style.stroke = gaugeColor;
  pctEl.className = `font-mono text-4xl font-bold ${textColor}`;

  // Generate warnings
  const warnings = [];
  if (wine >= 8) warnings.push({ type: '🚨', text: `${wine} pahare de vino?! Fegato in PERICOLO. Chiama un dottore domani.`, color: 'text-red-400' });
  else if (wine >= 6) warnings.push({ type: '⚠️', text: 'Consumul de vino supera livello raccomandat. Responsabilità zero.', color: 'text-orange-400' });
  else if (wine >= 4) warnings.push({ type: '🟡', text: 'Vino intake: elevato ma ancora accettabile per standard italiano.', color: 'text-yellow-400' });
  else if (wine >= 2) warnings.push({ type: '✅', text: 'Doza di vino: perfettamente bilanciata. Un italiano aprobar.', color: 'text-emerald-400' });
  if (wine === 0) warnings.push({ type: '🤔', text: 'Zero vino? Ma sei sicuro che vai in Italia?', color: 'text-yellow-400' });

  if (espresso === 0) warnings.push({ type: '🚨', text: 'ZERO ESPRESSO?! Missione compromessa. Abort abort. Disastro.', color: 'text-red-400' });
  else if (espresso === 1) warnings.push({ type: '⚠️', text: 'Un singur espresso? Insulto per la cultura italiana.', color: 'text-orange-400' });
  else if (espresso >= 2 && espresso <= 4) warnings.push({ type: '✅', text: 'Toleranță espresso: nella norma italiana accettabile.', color: 'text-emerald-400' });
  else if (espresso >= 7) warnings.push({ type: '🚨', text: `${espresso} espresso detectați. Battito cardiaco: PERICOLOSO. Troppo caffè!`, color: 'text-red-400' });
  else if (espresso >= 5) warnings.push({ type: '⚠️', text: `${espresso} espresso — nivel ridicat. Mâinile tremură deja?`, color: 'text-orange-400' });

  if (sleep <= 2) warnings.push({ type: '🚨', text: `${sleep}h de somn?! Zombie mode activat. Nu ești om, ești un cadavru ambulant.`, color: 'text-red-400' });
  else if (sleep <= 4) warnings.push({ type: '⚠️', text: `Doar ${sleep}h de somn — risc de dezbateri filozofice inutile dopo le 2 di notte.`, color: 'text-orange-400' });
  else if (sleep >= 7 && sleep <= 8) warnings.push({ type: '✅', text: 'Programma sonno: sospettosamente sano per una vacanza. Bravo!', color: 'text-emerald-400' });
  else if (sleep >= 10) warnings.push({ type: '🤔', text: `${sleep}h de somn? Ești în vacanță, nu în hibernare.`, color: 'text-yellow-400' });

  if (sea >= 5) warnings.push({ type: '⚠️', text: 'Probabilitate di scottatura: RIDICATĂ. Aloe vera e cremă SPF 50, subito.', color: 'text-orange-400' });
  else if (sea >= 2 && sea <= 4) warnings.push({ type: '✅', text: 'Expunere al mare: doză optimală de vitamina D e relax.', color: 'text-emerald-400' });
  if (sea === 0) warnings.push({ type: '😱', text: 'Zero ore la mare? Ești la COASTĂ. Ieși din cameră!', color: 'text-red-400' });

  if (pasta >= 7) warnings.push({ type: '🚨', text: `${pasta} porzioni di pasta?! Cintura esplode. Stomacul capitulează. Coma alimentară iminentă.`, color: 'text-red-400' });
  else if (pasta >= 5) warnings.push({ type: '⚠️', text: `Sovraccarico pasta detectat (${pasta} porzioni). Cintura in pericolo serios.`, color: 'text-orange-400' });
  else if (pasta >= 2 && pasta <= 3) warnings.push({ type: '✅', text: 'Intake di pasta: perfettamente italiano. Bravo agente!', color: 'text-emerald-400' });
  if (pasta === 0) warnings.push({ type: '😱', text: 'ZERO pasta in Italia? Questo è un crimine. Un CRIMINE.', color: 'text-red-400' });

  // Combo warnings
  if (wine > 4 && sleep < 5) warnings.push({ type: '🔴', text: 'Raportul vino-sonno: catastrofal. Hangover-ul va fi LEGENDAR.', color: 'text-red-400' });
  if (espresso > 5 && sleep < 4) warnings.push({ type: '🔴', text: 'Caffeina + zero sonno = monologuri filozofice inarrestabili la ora 3.', color: 'text-red-400' });
  if (wine === 0 && pasta === 0 && espresso === 0) warnings.push({ type: '💀', text: 'Zero vin, zero paste, zero cafea. De ce mai mergi în Italia?!', color: 'text-red-400' });

  const warningsEl = document.getElementById('survival-warnings');
  warningsEl.innerHTML = warnings.map(w =>
    `<div class="flex items-start gap-2 ${w.color}"><span class="flex-shrink-0">${w.type}</span><span class="text-xs">${w.text}</span></div>`
  ).join('');
}

function shareSurvival() {
  const wine = document.getElementById('slider-wine').value;
  const espresso = document.getElementById('slider-espresso').value;
  const sleep = document.getElementById('slider-sleep').value;
  const sea = document.getElementById('slider-sea').value;
  const pasta = document.getElementById('slider-pasta').value;
  const pct = document.getElementById('survival-pct').textContent;

  const text = `🏥 RAPPORTO SOPRAVVIVENZA ANZIO\n━━━━━━━━━━━━━━━━━━━\n\n🍷 Vino/zi: ${wine}\n☕ Espresso/zi: ${espresso}\n🌙 Sonno: ${sleep}h\n🌊 Mare: ${sea}h\n🍝 Porzioni pasta: ${pasta}\n\n📊 TASSO DI SOPRAVVIVENZA: ${pct}\n\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── INTELLIGENCE DASHBOARD ───────────────────────────────

function generateIntelReport() {
  const template = pick(INTEL_REPORT_TEMPLATES);
  const reportEl = document.getElementById('intel-report');
  const contentEl = document.getElementById('intel-report-content');

  // Pick a single person for this report to ensure name-result consistency
  const person = pick(PEOPLE);
  const lines = template.lines.map(l => {
    // Replace {person} with the same chosen person throughout this report
    let filled = l.replace(/\{person\}/g, `${person.emoji} ${person.name}`);
    return fillTemplate(filled);
  });

  contentEl.innerHTML = `<div class="text-anzio-gold font-bold mb-2">${template.title}</div>` +
    lines.map(l => l ? `<div>${l}</div>` : `<div class="h-2"></div>`).join('');

  reportEl.classList.remove('hidden');
  reportEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function generateSuspect() {
  const person = pick(PEOPLE);
  const profileEl = document.getElementById('suspect-profile');
  const contentEl = document.getElementById('suspect-content');

  const codename = pick(SUSPECT_CODENAMES);
  const clearance = randInt(3, 9);
  const strengths = pickN(SUSPECT_STRENGTHS, 3);
  const weaknesses = pickN(SUSPECT_WEAKNESSES, 3);
  const note = pick(SUSPECT_NOTES);
  const threatLevel = pick(['LOW', 'MODERATE', 'HIGH', 'ELEVATED', 'PASTA-LEVEL']);

  contentEl.innerHTML = `
    <div class="text-anzio-sea font-bold mb-2">${person.emoji} ${person.name} — "${codename}"</div>
    <div>NIVEL ACCES: ESPRESSO-${clearance}</div>
    <div>ȚARA / PAESE: ${person.country}</div>
    <div>TRĂSĂTURĂ / TRATTO: ${person.trait}</div>
    <div>NIVEL AMENINȚARE: ${threatLevel}</div>
    <div class="h-2"></div>
    <div class="text-emerald-400">PUNCTE FORTE / PUNTI DI FORZA:</div>
    ${strengths.map(s => `<div>▸ ${s}</div>`).join('')}
    <div class="h-2"></div>
    <div class="text-anzio-coral">PUNCTE SLABE / DEBOLEZZE:</div>
    ${weaknesses.map(w => `<div>▸ ${w}</div>`).join('')}
    <div class="h-2"></div>
    <div class="text-stone-500 italic">📝 ${note}</div>
  `;

  profileEl.classList.remove('hidden');
  profileEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function shareIntelReport() {
  const text = `🕵️ SIA MISSION BRIEFING\n━━━━━━━━━━━━━━━━━━━\nMISSION: OPERAZIONE ANZIO 2026\nACCESS LEVEL: OMEGA\n\n👥 Operativi: 16\n☕ Espresso forecast: 384\n🍷 Wine level: CRITICAL\n🍝 Pasta reserves: ∞\n\n⚠️ PRIMARY RISKS:\n▸ Late night philosophical debates\n▸ Overconfidence in Italian\n▸ Uncontrolled pasta ordering\n▸ Spontaneous relocation declarations\n\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── ITALIAN QUIZ ─────────────────────────────────────────

let quizState = {
  current: 0,
  score: 0,
  answered: false,
};

function initQuiz() {
  // Shuffle and pick 10 random questions from the pool
  const shuffled = [...ITALIAN_QUIZ].sort(() => Math.random() - 0.5);
  quizQuestions = shuffled.slice(0, 10);
  quizState = { current: 0, score: 0, answered: false };
  document.getElementById('quiz-area').classList.remove('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = quizQuestions[quizState.current];
  document.getElementById('quiz-current').textContent = quizState.current + 1;
  document.getElementById('quiz-total').textContent = quizQuestions.length;
  document.getElementById('quiz-score-display').textContent = `SCORE: ${quizState.score}`;
  document.getElementById('quiz-progress').style.width = `${((quizState.current + 1) / quizQuestions.length) * 100}%`;
  document.getElementById('quiz-question').textContent = q.question;

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = q.options.map((opt, i) => `
    <div class="quiz-option" onclick="answerQuiz(${i})" data-index="${i}">
      <span class="text-stone-500 font-mono text-xs mr-2">${String.fromCharCode(65 + i)}.</span>
      ${opt}
    </div>
  `).join('');

  quizState.answered = false;
}

function answerQuiz(index) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizQuestions[quizState.current];
  const options = document.querySelectorAll('.quiz-option');

  options.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === q.correct) opt.classList.add('correct');
    if (i === index && i !== q.correct) opt.classList.add('wrong');
  });

  if (index === q.correct) quizState.score++;

  // Show fun fact
  const funFactEl = document.createElement('div');
  funFactEl.className = 'mt-3 text-sm text-stone-400 italic animate-fade-in';
  funFactEl.textContent = `💡 ${q.funFact}`;
  document.getElementById('quiz-options').appendChild(funFactEl);

  // Next question or results
  setTimeout(() => {
    if (quizState.current < quizQuestions.length - 1) {
      quizState.current++;
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  }, 2000);
}

function showQuizResults() {
  document.getElementById('quiz-area').classList.add('hidden');
  document.getElementById('quiz-results').classList.remove('hidden');

  const pct = Math.round((quizState.score / quizQuestions.length) * 100);

  // Determine level
  let level, emoji, desc, confidence, comprehension, verdict;
  if (pct >= 90) {
    level = 'QUASI ITALIANO'; emoji = '🇮🇹'; desc = 'Aproape italian. Lipsește doar accentul și un bunic din Napoli.';
    confidence = 99; comprehension = 78;
    verdict = 'Felicitări! Poți comanda espresso fără să fie rușinos. Chelnerul te va trata cu respect moderat.';
  } else if (pct >= 70) {
    level = 'TOURIST ADVANCED'; emoji = '🤌'; desc = 'Știi mai mult decât 90% din turiști. Chelnerul va fi impresionat 3 secunde.';
    confidence = 94; comprehension = 45;
    verdict = 'Nivel respectabil. Poți supraviețui la restaurant fără Google Translate. Probabil.';
  } else if (pct >= 50) {
    level = 'TOURIST STANDARD'; emoji = '😅'; desc = 'Înțelegi meniul, dar doar dacă are poze.';
    confidence = 87; comprehension = 23;
    verdict = 'Ești la nivelul "arăt cu degetul pe meniu." E OK, funcționează excelent în Italia.';
  } else if (pct >= 30) {
    level = 'SURVIVAL MODE'; emoji = '🆘'; desc = 'Poți comanda apă. Cam atât.';
    confidence = 72; comprehension = 12;
    verdict = 'Recomandare: stai lângă Dani tot timpul. El traduce, tu zâmbești.';
  } else {
    level = 'LOST IN TRANSLATION'; emoji = '🫠'; desc = 'Nici AI-ul nu te poate salva.';
    confidence = 95; comprehension = 3;
    verdict = 'Nu-ți face griji. Gesturile funcționează. Probabil. Ia-ți un dicționar. Și noroc.';
  }

  document.getElementById('quiz-result-emoji').textContent = emoji;
  document.getElementById('quiz-result-level').textContent = level;
  document.getElementById('quiz-result-desc').textContent = desc;
  document.getElementById('quiz-confidence').textContent = `${confidence}%`;
  document.getElementById('quiz-comprehension').textContent = `${comprehension}%`;
  document.getElementById('quiz-fun-verdict').innerHTML = `<span class="text-anzio-gold not-italic">🏆 Score: ${quizState.score}/${quizQuestions.length}</span><br>${verdict}`;

  // Animate bars
  setTimeout(() => {
    document.getElementById('quiz-conf-bar').style.width = `${confidence}%`;
    document.getElementById('quiz-comp-bar').style.width = `${comprehension}%`;
  }, 200);

  if (pct >= 70) launchConfetti();
}

function resetQuiz() {
  initQuiz();
}

function shareQuizResult() {
  const level = document.getElementById('quiz-result-level').textContent;
  const confidence = document.getElementById('quiz-confidence').textContent;
  const comprehension = document.getElementById('quiz-comprehension').textContent;
  const score = quizState.score;
  const total = ITALIAN_QUIZ.length;

  const text = `🇮🇹 ITALIAN LEVEL DETECTOR\n━━━━━━━━━━━━━━━━━━━\n\n📊 Score: ${score}/${total}\n🏆 Level: ${level}\n\n💪 Confidence when speaking: ${confidence}\n🧠 Actual comprehension: ${comprehension}\n\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── PARTY GAMES ──────────────────────────────────────────

function renderGamesList() {
  const container = document.getElementById('games-list');
  container.innerHTML = PARTY_GAMES.map(g => `
    <div class="game-card" onclick="selectGame('${g.id}')">
      <div class="game-card-header">
        <span class="text-2xl">${g.emoji}</span>
        <div>
          <div class="font-display font-bold text-stone-200">${g.name}</div>
          <div class="text-xs text-stone-500">${g.subtitle}</div>
        </div>
      </div>
      <div class="game-card-meta">
        <span>👥 ${g.players}</span>
        <span>⏱️ ${g.time}</span>
        <span>${g.difficulty}</span>
      </div>
    </div>
  `).join('');
}

function selectGame(id) {
  currentGameId = id;
  gameWordIndex = 0;
  const game = PARTY_GAMES.find(g => g.id === id);
  if (!game) return;

  // Highlight selected card
  document.querySelectorAll('.game-card').forEach(c => c.classList.remove('selected'));
  const cards = document.querySelectorAll('.game-card');
  const idx = PARTY_GAMES.findIndex(g => g.id === id);
  if (cards[idx]) cards[idx].classList.add('selected');

  const detail = document.getElementById('game-detail');
  detail.classList.remove('hidden');
  detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  let rulesHtml = game.rules.map((r, i) => `<div class="game-rule"><span class="game-rule-num">${i + 1}</span>${r}</div>`).join('');

  // Add special content based on game type
  let specialContent = '';
  if (game.tabooCards && game.tabooCards.length > 0) {
    specialContent = `
      <div class="mt-4">
        <div class="font-mono text-xs text-anzio-gold tracking-wider mb-2">🃏 CARDURI TABOO — Trage &amp; Suffer:</div>
        <div id="taboo-card-area" class="text-center"></div>
        <button class="btn-anzio btn-primary text-sm mt-2" onclick="drawTabooCard()">🃏 Trage un Card Trilingv</button>
      </div>`;
  }
  if (game.truths && game.truths.length > 0) {
    specialContent += `
      <div class="mt-4">
        <div class="font-mono text-xs text-anzio-gold tracking-wider mb-2">🎯 ALEGE-ȚI DESTINUL:</div>
        <div id="tod-result" class="text-center mb-3"></div>
        <div class="flex gap-2 justify-center flex-wrap">
          <button class="btn-anzio btn-primary text-sm" onclick="drawTruth()">😇 Verit&agrave;</button>
          <button class="btn-anzio btn-secondary text-sm" onclick="drawDare()">🔥 Penitenza</button>
        </div>
      </div>`;
  }
  if (game.debateTopics && game.debateTopics.length > 0) {
    specialContent += `
      <div class="mt-4">
        <div class="font-mono text-xs text-anzio-gold tracking-wider mb-2">🎲 GENERATORUL DI DIBATTITI:</div>
        <div id="debate-topic-area" class="text-center mb-3"></div>
        <button class="btn-anzio btn-primary text-sm" onclick="drawDebateTopic()">🤔 Trage un Subiect!</button>
      </div>`;
  }

  let wordSection = '';
  if (game.words && game.words.length > 0) {
    const wordLabel = game.id === 'storytelling'
      ? '🎭 TWIST GENERATOR — Plot Twists Random:'
      : game.id === 'master-quiz'
      ? '❓ GENERATOR DE QUESTIONS:'
      : '🎲 GENERATORUL DI PAROLE:';
    wordSection = `
      <div class="mt-4">
        <div class="font-mono text-xs text-anzio-gold tracking-wider mb-2">${wordLabel}</div>
        <div id="game-word-display" class="text-center text-xl font-display font-bold text-stone-200 py-4 glass-card mb-3" style="min-height:3.5rem;">
          Apasă il bottone ↓
        </div>
        <div class="flex gap-2 justify-center">
          <button class="btn-anzio btn-primary text-sm" onclick="drawGameWord()">🎲 Random!</button>
        </div>
      </div>`;
  }

  detail.innerHTML = `
    <div class="flex items-center gap-3 mb-4">
      <span class="text-3xl">${game.emoji}</span>
      <div>
        <div class="font-display text-xl font-bold text-stone-100">${game.name}</div>
        <div class="text-sm text-stone-400">${game.description}</div>
      </div>
    </div>
    <div class="game-meta-pills mb-4">
      <span class="game-pill">👥 ${game.players} jucători</span>
      <span class="game-pill">⏱️ ${game.time}</span>
      <span class="game-pill">Dificultate: ${game.difficulty}</span>
    </div>
    <div class="font-mono text-xs text-anzio-sky tracking-wider mb-2">📋 REGULI:</div>
    ${rulesHtml}
    ${specialContent}
    ${wordSection}
    <div class="mt-4 text-sm text-stone-500 italic glass-card p-3">
      💡 ${game.variant}
    </div>
  `;
}

function drawGameWord() {
  const game = PARTY_GAMES.find(g => g.id === currentGameId);
  if (!game || !game.words || game.words.length === 0) return;
  const word = game.words[Math.floor(Math.random() * game.words.length)];
  const display = document.getElementById('game-word-display');
  display.style.transform = 'scale(0.8)';
  display.style.opacity = '0';
  setTimeout(() => {
    display.textContent = word;
    display.style.transition = 'all 0.3s ease-out';
    display.style.transform = 'scale(1)';
    display.style.opacity = '1';
  }, 150);
}

function drawTabooCard() {
  const game = PARTY_GAMES.find(g => g.id === currentGameId);
  if (!game || !game.tabooCards) return;
  const card = game.tabooCards[Math.floor(Math.random() * game.tabooCards.length)];
  const area = document.getElementById('taboo-card-area');
  area.innerHTML = `
    <div class="taboo-card animate-fade-in">
      <div class="taboo-word">${card.word}</div>
      <div class="taboo-forbidden-label">🚫 CUVINTE INTERZISE:</div>
      ${card.forbidden.map(f => `<div class="taboo-forbidden">${f}</div>`).join('')}
    </div>
  `;
}

function drawTruth() {
  const game = PARTY_GAMES.find(g => g.id === currentGameId);
  if (!game || !game.truths) return;
  const truth = game.truths[Math.floor(Math.random() * game.truths.length)];
  const result = document.getElementById('tod-result');
  result.innerHTML = `<div class="glass-card p-4 animate-fade-in"><span class="text-anzio-sky font-mono text-xs">😇 VERIT\u00C0 — Risposta sincera, per favore</span><div class="text-stone-200 mt-1 text-sm leading-relaxed">${truth}</div></div>`;
}

function drawDare() {
  const game = PARTY_GAMES.find(g => g.id === currentGameId);
  if (!game || !game.dares) return;
  const dare = game.dares[Math.floor(Math.random() * game.dares.length)];
  const result = document.getElementById('tod-result');
  result.innerHTML = `<div class="glass-card p-4 animate-fade-in" style="border-color: rgba(239,68,68,0.3);"><span class="text-anzio-coral font-mono text-xs">\ud83d\udd25 PENITENZA — Nessuna piet\u00E0</span><div class="text-stone-200 mt-1 text-sm leading-relaxed">${dare}</div></div>`;
}

function drawDebateTopic() {
  const game = PARTY_GAMES.find(g => g.id === currentGameId);
  if (!game || !game.debateTopics) return;
  const topic = game.debateTopics[Math.floor(Math.random() * game.debateTopics.length)];
  const area = document.getElementById('debate-topic-area');
  area.innerHTML = `
    <div class="glass-card p-4 animate-fade-in" style="border-color: rgba(168, 85, 247, 0.3);">
      <span class="font-mono text-xs text-purple-400">🤔 SUBIECT DE DEZBATERE</span>
      <div class="text-stone-200 mt-2 text-sm leading-relaxed font-medium">${topic}</div>
      <div class="text-stone-500 text-xs mt-2 font-mono">Echipa 🅰️ = PRO &nbsp;&nbsp;|&nbsp;&nbsp; Echipa 🅱️ = CONTRA</div>
    </div>
  `;
}

function shareGames() {
  const text = `🎮 PARTY GAMES — Operazione Anzio\n━━━━━━━━━━━━━━━━━━━\n\n${PARTY_GAMES.map(g => `${g.emoji} ${g.name} — ${g.subtitle} (${g.players} jucători)`).join('\n')}\n\n${PARTY_GAMES.length} jocuri de grup, concepute pentru seri epice pe terasă la Anzio! 🍷\n\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── ANZIO AI ──────────────────────────────────────────────

let aiSessionHistory = [];   // indices shown this session
let aiRegenerateCount = 0;   // consecutive regenerations per question

function classifyQuestion(q) {
  const lower = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (lower.match(/rom[ae]|visit|excurs|colosseum|vatican|pantheon|forum|trastevere|andiamo/)) return 'rome';
  if (lower.match(/pasta|wine|vin|manca|food|mancare|carbonara|pizza|risotto|cacio|pepe|amatriciana/)) return 'pasta';
  if (lower.match(/weather|vreme|meteo|soare|ploaie|cald|temper|tempo|grad|frig|umed/)) return 'weather';
  if (lower.match(/pay|plat|paga|bill|conto|bani|cost|scump|ieftin|pret|euro|cash|card|money|bacsis|tip/)) return 'pay';
  if (lower.match(/espresso|caf|coffee|cafea|cappuccin|latte|macchiato/)) return 'espresso';
  if (lower.match(/plaj|beach|mare|sea|inot|swim|nisip|sand|spiaggia|bronz|prosop|unde.*mare/)) return 'beach';
  if (lower.match(/gelato|inghetat|ice cream|pistacchio|dolce|desert|ciocolat|stracciatel/)) return 'gelato';
  return 'default';
}

function extractContext(q) {
  const lower = q.toLowerCase();
  const ctx = {};
  // Extract person names mentioned
  const names = PEOPLE.map(p => p.name.toLowerCase());
  ctx.mentionedPeople = PEOPLE.filter(p => lower.includes(p.name.toLowerCase()));
  // Extract time references
  if (lower.match(/maine|domani|tomorrow/)) ctx.time = 'mâine';
  if (lower.match(/azi|oggi|today/)) ctx.time = 'azi';
  if (lower.match(/seara|sera|evening|noapte|night/)) ctx.time = 'diseară';
  if (lower.match(/dimineata|mattina|morning/)) ctx.time = 'dimineață';
  // Extract quantity words
  const numMatch = lower.match(/(\d+)/);
  if (numMatch) ctx.number = numMatch[1];
  // Extract key nouns for context injection
  ctx.questionWords = q.split(/\s+/).filter(w => w.length > 3).slice(0, 5);
  return ctx;
}

function contextualizeResponse(response, question, ctx) {
  let text = response;
  // If people are mentioned, try to inject their names/traits
  if (ctx.mentionedPeople && ctx.mentionedPeople.length > 0) {
    const p = ctx.mentionedPeople[0];
    const personalLines = [
      `\n\n📋 Nota specială despre ${p.emoji} ${p.name}: "${p.trait}" — deci da, ${p.name} ar face exact asta.`,
      `\n\n🕵️ Dosarul pe ${p.emoji} ${p.name} (${p.trait}) confirmă: this checks out, amico.`,
      `\n\n📁 Am verificat fișa operativă a lui ${p.emoji} ${p.name}. Concluzie: e 100% on-brand pentru el/ea.`,
    ];
    text += pick(personalLines);
  }
  // Add time-specific flavor
  if (ctx.time) {
    const timeLines = {
      'mâine': '\n\n⏰ P.S. — Mâine? Mâine e "domani" în italiană, care practic înseamnă "poate, poate nu, chi lo sa?"',
      'azi': '\n\n⏰ P.S. — Oggi è un bel giorno. Fiecare zi la Anzio e un bel giorno, tbh.',
      'diseară': '\n\n🌙 P.S. — Stasera! Cea mai bună parte a zilei. Aperitivo, cena, și zero regrete.',
      'dimineață': '\n\n☀️ P.S. — La mattina presto, când Italia încă doarme — cei mai magic moments, fratello.',
    };
    if (timeLines[ctx.time]) text += timeLines[ctx.time];
  }
  // If a number was mentioned, comment on it
  if (ctx.number && parseInt(ctx.number) > 5) {
    text += `\n\n📊 ${ctx.number}? That's rookie numbers. La Anzio nu numărăm, trăim la maxim, capito?`;
  }
  return text;
}

function askAnzioAI() {
  const input = document.getElementById('ai-input');
  const q = input.value.trim();
  if (!q) return;

  const responseEl = document.getElementById('ai-response');
  const answerEl = document.getElementById('ai-answer');
  const disclaimerEl = document.getElementById('ai-disclaimer');
  const processingEl = document.getElementById('ai-processing');

  responseEl.classList.remove('hidden');
  answerEl.textContent = '';
  disclaimerEl.textContent = '';
  processingEl.style.display = 'block';

  // Processing messages cycle
  const procMsgs = [
    'Procesare cu rețele neurale alimentate cu limoncello...',
    'Consultăm oracolul din port... 🐟',
    'Analizzando con intelligenza artificiale e vino rosso...',
    'Running algoritm: espresso × gelato ÷ siesta = risposta...',
    'Interogăm pescărușii inteligenți din Anzio...',
  ];
  processingEl.textContent = pick(procMsgs);

  // Fake processing delay
  setTimeout(() => {
    const category = classifyQuestion(q);
    const pool = AI_RESPONSES[category];
    const ctx = extractContext(q);

    // Pick response avoiding recent ones (no repeat until 10 shown)
    const catKey = category;
    let available = pool.filter((_, i) => !aiSessionHistory.includes(catKey + '_' + i));
    if (available.length === 0) {
      // Reset history for this category after all shown
      aiSessionHistory = aiSessionHistory.filter(h => !h.startsWith(catKey + '_'));
      available = pool;
    }
    const chosenIdx = pool.indexOf(pick(available));
    aiSessionHistory.push(catKey + '_' + chosenIdx);
    // Keep history bounded
    if (aiSessionHistory.length > pool.length * Object.keys(AI_RESPONSES).length) {
      aiSessionHistory = aiSessionHistory.slice(-30);
    }

    let response = pool[chosenIdx];
    // Contextualize response with question details
    response = contextualizeResponse(response, q, ctx);

    // Pick disclaimer avoiding recent
    const disclaimer = pick(AI_DISCLAIMERS);

    processingEl.style.display = 'none';

    // Typewriter effect — use innerHTML for line breaks
    let charIndex = 0;
    let typedText = '';
    const typeInterval = setInterval(() => {
      if (charIndex < response.length) {
        typedText += response[charIndex];
        answerEl.innerHTML = typedText.replace(/\n/g, '<br>');
        charIndex++;
      } else {
        clearInterval(typeInterval);
        disclaimerEl.textContent = disclaimer;
        disclaimerEl.classList.add('animate-fade-in');
      }
    }, 18);

    responseEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, randInt(1000, 2200));
}

function quickAI(btn) {
  document.getElementById('ai-input').value = btn.textContent;
  askAnzioAI();
}

// ─── GUIDA TURISTICA ───────────────────────────────────────

let guideActiveCategory = 'all';
let guideFavorites = JSON.parse(localStorage.getItem('anzio-guide-favs') || '[]');

function initGuide() {
  renderGuideCategories();
  renderGuideActivities();
  setRandomGuideTip();
}

function renderGuideCategories() {
  const container = document.getElementById('guide-categories');
  if (!container) return;

  const allBtn = `<button class="guide-cat-btn active" data-cat="all" onclick="filterGuide('all')" style="--cat-color: #e7e5e4">
    <span>🗺️</span><span class="guide-cat-label">Tutte / Toate</span>
  </button>`;

  const catBtns = GUIDE_CATEGORIES.map(cat => `
    <button class="guide-cat-btn" data-cat="${cat.id}" onclick="filterGuide('${cat.id}')" style="--cat-color: ${cat.color}">
      <span>${cat.emoji}</span><span class="guide-cat-label">${cat.label.split(' / ')[0]}</span>
    </button>
  `).join('');

  container.innerHTML = allBtn + catBtns;
}

function filterGuide(catId) {
  guideActiveCategory = catId;

  // Update active button
  document.querySelectorAll('.guide-cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === catId);
  });

  // Update category description
  const descEl = document.getElementById('guide-cat-desc');
  if (catId === 'all') {
    descEl.textContent = 'Toate aventurile. Alege-ți destinul. Scegli il tuo destino.';
  } else {
    const cat = GUIDE_CATEGORIES.find(c => c.id === catId);
    descEl.textContent = cat ? cat.desc : '';
  }

  renderGuideActivities();
}

function renderGuideActivities() {
  const container = document.getElementById('guide-activities');
  if (!container) return;

  let activities = guideActiveCategory === 'all'
    ? [...GUIDE_ACTIVITIES]
    : GUIDE_ACTIVITIES.filter(a => a.cat === guideActiveCategory);

  if (activities.length === 0) {
    container.innerHTML = '<div class="text-center text-stone-600 font-mono text-sm py-8">Nessuna attività. Strange... 🤔</div>';
    return;
  }

  // Collapsed accordion view when showing all categories
  if (guideActiveCategory === 'all') {
    let html = '<div class="guide-activities-grid">';
    GUIDE_CATEGORIES.forEach(cat => {
      const catActs = activities.filter(a => a.cat === cat.id);
      if (catActs.length === 0) return;
      // Category label spanning full row
      html += `<div style="grid-column: 1 / -1; margin-top: 0.75rem;" class="font-mono text-xs tracking-wider first:mt-0">
        <span style="color: ${cat.color};">${cat.emoji} ${cat.label}</span>
        <span style="color: #57534e; margin-left: 0.5rem;">(${catActs.length})</span>
      </div>`;
      catActs.forEach((act, i) => {
        html += renderGuideCard(act, cat, i);
      });
    });
    html += '</div>';
    container.innerHTML = html;
  } else {
    // Single category — show all cards in grid
    container.innerHTML = `<div class="guide-activities-grid">${activities.map((act, i) => {
      const cat = GUIDE_CATEGORIES.find(c => c.id === act.cat);
      return renderGuideCard(act, cat, i);
    }).join('')}</div>`;
  }
}

function renderGuideCard(act, cat, i) {
  const isFav = guideFavorites.includes(act.title);
  return `
    <div class="guide-activity-card" style="--card-accent: ${cat ? cat.color : '#f59e0b'}; animation-delay: ${i * 0.06}s">
      <div class="guide-card-header">
        <h4 class="guide-card-title">${act.title}</h4>
        <button class="guide-fav-btn ${isFav ? 'active' : ''}" onclick="toggleGuideFav(this, '${act.title.replace(/'/g, "\\'")}')" title="Salvează">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <p class="guide-card-desc">${act.desc}</p>
      <div class="guide-card-tip">
        <span class="guide-tip-label">💡 Pro tip:</span> ${act.tip}
      </div>
      <div class="guide-card-meta">
        <span class="guide-meta-tag">⏱️ ${act.duration}</span>
        <span class="guide-meta-tag">💰 ${act.cost}</span>
        <span class="guide-meta-tag">${act.intensity}</span>
      </div>
    </div>
  `;
}

function toggleGuideGroup(btn) {
  const items = btn.parentElement.querySelector('.guide-group-items');
  const arrow = btn.querySelector('.guide-group-arrow');
  items.classList.toggle('collapsed');
  arrow.textContent = items.classList.contains('collapsed') ? '▼' : '▲';
}

function toggleGuideFav(btn, title) {
  const idx = guideFavorites.indexOf(title);
  if (idx > -1) {
    guideFavorites.splice(idx, 1);
    btn.innerHTML = '🤍';
    btn.classList.remove('active');
    showToast('💔 Scos din preferite');
  } else {
    guideFavorites.push(title);
    btn.innerHTML = '❤️';
    btn.classList.add('active');
    showToast('❤️ Adăugat la preferite!');
  }
  localStorage.setItem('anzio-guide-favs', JSON.stringify(guideFavorites));
}

function setRandomGuideTip() {
  const tipEl = document.getElementById('guide-random-tip');
  if (tipEl) {
    tipEl.textContent = pick(GUIDE_RANDOM_TIPS);
  }
}

function shuffleGuide() {
  // Shuffle activities and re-render
  GUIDE_ACTIVITIES.sort(() => Math.random() - 0.5);
  renderGuideActivities();
  setRandomGuideTip();
  showToast('🎲 Activități amestecate! Shuffle riuscito!');
}

function getRandomActivity() {
  const activities = guideActiveCategory === 'all'
    ? GUIDE_ACTIVITIES
    : GUIDE_ACTIVITIES.filter(a => a.cat === guideActiveCategory);

  const act = pick(activities);
  const cat = GUIDE_CATEGORIES.find(c => c.id === act.cat);

  const container = document.getElementById('guide-random-pick');
  container.classList.remove('hidden');
  container.innerHTML = `
    <div class="guide-random-card animate-slide-up" style="--card-accent: ${cat.color}">
      <div class="font-mono text-xs tracking-wider mb-2" style="color: ${cat.color}">🎲 RANDOM PICK — ${cat.emoji} ${cat.label}</div>
      <h4 class="text-lg font-display font-bold text-stone-200 mb-2">${act.title}</h4>
      <p class="text-sm text-stone-400 mb-2">${act.desc}</p>
      <div class="text-xs text-stone-500 italic mb-3">💡 ${act.tip}</div>
      <div class="flex flex-wrap gap-2 text-xs">
        <span class="guide-meta-tag">⏱️ ${act.duration}</span>
        <span class="guide-meta-tag">💰 ${act.cost}</span>
        <span class="guide-meta-tag">${act.intensity}</span>
      </div>
    </div>
  `;
  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function shareGuideActivity() {
  const activities = guideActiveCategory === 'all'
    ? GUIDE_ACTIVITIES
    : GUIDE_ACTIVITIES.filter(a => a.cat === guideActiveCategory);
  const act = pick(activities);
  const cat = GUIDE_CATEGORIES.find(c => c.id === act.cat);

  const text = `🗺️ GUIDA TURISTICA ANZIO\n━━━━━━━━━━━━━━━━━━━\n${cat.emoji} ${cat.label}\n\n${act.title}\n${act.desc}\n\n💡 Pro tip: ${act.tip}\n⏱️ ${act.duration} | 💰 ${act.cost}\n\n━━━━━━━━━━━━━━━━━━━\n🔗 anzio.lioran.org`;
  copyToClipboard(text);
}

// ─── FLOATING NAV ──────────────────────────────────────────

function initNav() {
  // Only observe scrollable sections (hero + questionario-cta)
  // The rest are tab-based and handled by switchMainTab()
  const scrollSections = document.querySelectorAll('#hero, #questionario-cta');
  const navLinks = document.querySelectorAll('.floating-nav a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-30% 0px -70% 0px' });

  scrollSections.forEach(section => {
    if (section.id) observer.observe(section);
  });
}

// ─── SCROLL ANIMATIONS ────────────────────────────────────

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.glass-card').forEach(card => {
    // Don't hide survival section — gauge needs to be visible for initial render
    const parentSection = card.closest('section');
    if (parentSection && parentSection.id === 'survival') {
      card.style.opacity = '1';
    } else {
      card.style.opacity = '0';
    }
    observer.observe(card);
  });
}

// ─── PWA SERVICE WORKER + INSTALL PROMPT ────────────────────

let _deferredInstallPrompt = null;

function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
      // SW registration failed, app still works
    });
  }

  // Capture the install prompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _deferredInstallPrompt = e;
    showInstallBanner();
  });

  // If already installed as PWA, hide any banner
  window.addEventListener('appinstalled', () => {
    _deferredInstallPrompt = null;
    hideInstallBanner();
  });

  // Fallback: show iOS-specific banner if on Safari
  if (isIOSSafari() && !isStandalone()) {
    setTimeout(() => showIOSInstallHint(), 2000);
  }
}

function isIOSSafari() {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

function showInstallBanner() {
  if (document.getElementById('pwa-install-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'pwa-install-banner';
  banner.innerHTML = `
    <div style="position:fixed;bottom:0;left:0;right:0;z-index:9999;padding:12px 16px;
      background:linear-gradient(135deg,#1c1917,#292524);border-top:1px solid rgba(245,158,11,0.3);
      display:flex;align-items:center;gap:12px;font-family:'Space Grotesk',sans-serif;
      box-shadow:0 -4px 20px rgba(0,0,0,0.5);animation:slideUpInstall 0.4s ease-out;">
      <div style="width:40px;height:40px;border-radius:10px;background:rgba(245,158,11,0.15);
        display:flex;align-items:center;justify-content:center;flex-shrink:0;
        border:1px solid rgba(245,158,11,0.2);">
        <span style="font-size:20px;">🏖️</span>
      </div>
      <div style="flex:1;min-width:0;">
        <div style="color:#fde68a;font-size:13px;font-weight:600;">Instalează Operazione Anzio</div>
        <div style="color:#a8a29e;font-size:11px;margin-top:2px;">Acces rapid de pe ecranul principal</div>
      </div>
      <button onclick="triggerInstall()" style="padding:8px 16px;border-radius:8px;
        background:linear-gradient(135deg,#f59e0b,#d97706);border:none;color:#1c1917;
        font-weight:700;font-size:12px;cursor:pointer;white-space:nowrap;
        font-family:'Space Grotesk',sans-serif;">INSTALEAZĂ</button>
      <button onclick="hideInstallBanner()" style="background:none;border:none;color:#78716c;
        font-size:18px;cursor:pointer;padding:4px 8px;line-height:1;">✕</button>
    </div>
  `;
  document.body.appendChild(banner);

  // Add slide-up animation
  if (!document.getElementById('pwa-install-style')) {
    const style = document.createElement('style');
    style.id = 'pwa-install-style';
    style.textContent = `
      @keyframes slideUpInstall {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }
}

function showIOSInstallHint() {
  if (document.getElementById('pwa-install-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'pwa-install-banner';
  banner.innerHTML = `
    <div style="position:fixed;bottom:0;left:0;right:0;z-index:9999;padding:14px 16px;
      background:linear-gradient(135deg,#1c1917,#292524);border-top:1px solid rgba(245,158,11,0.3);
      display:flex;align-items:center;gap:12px;font-family:'Space Grotesk',sans-serif;
      box-shadow:0 -4px 20px rgba(0,0,0,0.5);animation:slideUpInstall 0.4s ease-out;">
      <div style="width:40px;height:40px;border-radius:10px;background:rgba(245,158,11,0.15);
        display:flex;align-items:center;justify-content:center;flex-shrink:0;
        border:1px solid rgba(245,158,11,0.2);">
        <span style="font-size:20px;">🏖️</span>
      </div>
      <div style="flex:1;min-width:0;">
        <div style="color:#fde68a;font-size:13px;font-weight:600;">Instalează pe iPhone</div>
        <div style="color:#a8a29e;font-size:11px;margin-top:2px;">
          Apasă <span style="font-size:15px;vertical-align:middle;">⎙</span> Share → 
          <strong style="color:#d6d3d1;">Add to Home Screen</strong>
        </div>
      </div>
      <button onclick="hideInstallBanner()" style="background:none;border:none;color:#78716c;
        font-size:18px;cursor:pointer;padding:4px 8px;line-height:1;">✕</button>
    </div>
  `;
  document.body.appendChild(banner);

  if (!document.getElementById('pwa-install-style')) {
    const style = document.createElement('style');
    style.id = 'pwa-install-style';
    style.textContent = `
      @keyframes slideUpInstall {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }
}

function triggerInstall() {
  if (!_deferredInstallPrompt) return;
  _deferredInstallPrompt.prompt();
  _deferredInstallPrompt.userChoice.then((result) => {
    _deferredInstallPrompt = null;
    hideInstallBanner();
  });
}

function hideInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.remove();
}

// ─── MAIN TABS ─────────────────────────────────────────────

function switchMainTab(tabName) {
  // Hide all tab panels
  document.querySelectorAll('.main-tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  // Deactivate all tab buttons
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  // Show the selected panel
  const targetPanel = document.querySelector(`.main-tab-panel[data-main-tab="${tabName}"]`);
  if (targetPanel) {
    targetPanel.classList.add('active');
    // Ensure glass cards inside are visible (scroll animations may not have triggered)
    targetPanel.querySelectorAll('.glass-card').forEach(card => {
      card.style.opacity = '1';
      card.classList.add('animate-slide-up');
    });
    // Scroll so the section title is visible just below the sticky tab bar
    setTimeout(() => {
      const tabBar = document.getElementById('main-tabs-bar');
      const tabBarHeight = tabBar ? tabBar.offsetHeight : 0;
      const panelTop = targetPanel.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: panelTop - tabBarHeight - 8, behavior: 'smooth' });
    }, 30);
  }
  // Activate the selected button
  const targetBtn = document.querySelector(`.main-tab-btn[data-main-tab="${tabName}"]`);
  if (targetBtn) {
    targetBtn.classList.add('active');
    // Scroll the button into view within the tab bar
    targetBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
  // Re-trigger animations for intel stats if switching to intel tab
  if (tabName === 'intel') {
    animateIntelStats();
  }
}

function initMainTabs() {
  // No default tab active — hero zone shows on page load
  // User must click a tab to see content
}

// ═══════════════════════════════════════════════════════════
//  FLOATING FUNNY MESSAGES
// ═══════════════════════════════════════════════════════════

const FLOATING_MESSAGES = [
  { emoji: '🍕', name: 'Paul', text: 'numără câte felii de pizza au mai rămas', img: '🧮' },
  { emoji: '🔧', name: 'Cornel', text: 'inspectează instalația de apă a hotelului', img: '🏨' },
  { emoji: '📸', name: 'Roxana', text: 'a făcut 47 de poze în ultimele 5 minute', img: '📱' },
  { emoji: '🏊', name: 'Amir', text: 'refuză să iasă din mare de 3 ore', img: '🌊' },
  { emoji: '🗣️', name: 'Aida', text: 'face un TED Talk despre rangul de nisipul', img: '🎤' },
  { emoji: '💃', name: 'Angi', text: 'a descoperit al 4-lea beach bar "secret"', img: '🍹' },
  { emoji: '🔥', name: 'Antonia', text: 'zice "mă plictisesc" dar râde cel mai tare', img: '😂' },
  { emoji: '🦋', name: 'Lidia', text: 'a dispărut misterios acum 2 ore...', img: '🕵️' },
  { emoji: '🍷', name: 'Ionuț', text: 'comandă a 3-a sticlă "ultima, promit"', img: '🥂' },
  { emoji: '👑', name: 'Cristina', text: 'organizează activitățile de mâine', img: '📋' },
  { emoji: '🏡', name: 'Anamaria', text: 'gătește ceva "simplu" de 3 ore', img: '👩‍🍳' },
  { emoji: '🏗️', name: 'Madalin', text: 'critică structura unui zid roman', img: '🏛️' },
  { emoji: '🌸', name: 'Paula', text: 'mediază o "dezbatere" despre gelato', img: '🍦' },
  { emoji: '🌟', name: 'Adela', text: 'citește pe plajă ca un adult exemplar', img: '📖' },
  { emoji: '⚔️', name: 'Cezar', text: 'construiește un castel de nisip epic', img: '🏰' },
  { emoji: '🇮🇹', name: 'Daniel', text: 'corectează pronunția tuturor... din nou', img: '🗣️' },
  { emoji: '🍝', name: 'Medeea', text: 'doarme senin în timp ce toți sunt haotici', img: '😴' },
  { emoji: '☕', name: 'Paul', text: 'e la al 5-lea espresso "ultimul, jur"', img: '☕' },
  { emoji: '🌅', name: 'Roxana', text: 'face poza #200 cu apusul', img: '📷' },
  { emoji: '🎵', name: 'Angi', text: 'pune muzică la maxim pe terasă', img: '🔊' },
  { emoji: '🏖️', name: 'Cornel', text: 'instalează umbrela "la fix" cu busolă', img: '🧭' },
  { emoji: '🌊', name: 'Antonia', text: 'provocare: cine stă mai mult sub apă', img: '🤿' },
  { emoji: '⚡', name: 'Riki', text: 'acceptă orice provocare fără să clipească', img: '💪' },
  { emoji: '🍦', name: 'Cezar', text: 'vrea al treilea gelato, strategia: ochii mari', img: '🥺' },
  { emoji: '📊', name: 'Cristina', text: 'face un Excel cu cheltuielile zilei', img: '💻' },
  { emoji: '🎣', name: 'Ionuț', text: 'a găsit un loc de pescuit "perfect"', img: '🐟' },
  { emoji: '🧴', name: 'Anamaria', text: 'pune cremă SPF pe toată lumea din grup', img: '☀️' },
  { emoji: '🗺️', name: 'Daniel', text: 'planifică o excursie "spontană" de 4 ore', img: '📍' },
  { emoji: '🎨', name: 'Adela', text: 'desenează pe nisip o capodoperă', img: '✏️' },
  { emoji: '🐚', name: 'Aida', text: 'colecționează scoici și le cataloghează', img: '🔬' },
  { emoji: '😎', name: 'Madalin', text: 'declară că Italia e "acasă" de fapt', img: '🏠' },
  { emoji: '🧘', name: 'Paula', text: 'meditează pe plajă în haosul total', img: '🙏' },
  { emoji: '🎪', name: 'Lidia', text: 'revine cu un souvenir "unic" de 2 euro', img: '🎁' },
  { emoji: '🏋️', name: 'Amir', text: 'face flotări pe plajă să impresioneze', img: '💪' },
  { emoji: '🎭', name: 'Medeea', text: 'face fețe adorabile fără să știe', img: '🥰' },
];

let floatingMsgIndex = 0;
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
let shuffledFloating = shuffleArray(FLOATING_MESSAGES);

function spawnFloatingMsg() {
  const container = document.getElementById('floating-msg-container');
  if (!container) return;

  if (floatingMsgIndex >= shuffledFloating.length) {
    shuffledFloating = shuffleArray(FLOATING_MESSAGES);
    floatingMsgIndex = 0;
  }

  const msg = shuffledFloating[floatingMsgIndex++];
  const el = document.createElement('div');
  el.className = 'floating-msg';

  // Position in a more visible central band (30-70% horizontal, 20-75% vertical)
  const x = 20 + Math.random() * 55; // 20% to 75% — avoids edges
  const y = 15 + Math.random() * 60; // 15% to 75%
  el.style.left = x + '%';
  el.style.top = y + '%';

  el.innerHTML = `<span class="fm-emoji">${msg.img}</span> <span class="fm-name">${msg.name}</span> ${msg.text}`;

  container.appendChild(el);
  setTimeout(() => el.remove(), 8500);
}

function initFloatingMessages() {
  // First message after 4 seconds, then every 6-10 seconds
  setTimeout(() => {
    spawnFloatingMsg();
    setInterval(() => {
      spawnFloatingMsg();
    }, 7000 + Math.random() * 3000);
  }, 4000);
}

// ─── INIT ──────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  _enforceSession(false); // Hide content until authenticated
  // Init Firebase sync — wait for PINs to load before showing identity screen
  AnzioSync.init().then(() => {
    showUserIdentification();
  }).catch(() => {
    showUserIdentification();
  });
  initCountdown();
  initWeather();
  initMainTabs();
  initQuiz();
  updateSurvival();
  initGuide();
  renderGamesList();
  initCrewTabs();
  initNav();
  initScrollAnimations();
  registerSW();
  initFloatingMessages();
  initHQ();
  initNeuralDrag();
  _checkAdminVisibility();
  _showBroadcastBanner();
  // Intel stats animation is triggered by switchMainTab('intel')
});

function animateIntelStats() {
  // Animate the espresso counter
  const espressoEl = document.getElementById('intel-espresso');
  let count = 0;
  const target = 384;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    espressoEl.textContent = count;
  }, 30);
}

// ═══════════════════════════════════════════════════════════
//  CREW TABS — Echipa, Fun Zone, Motivație
// ═══════════════════════════════════════════════════════════

const FUN_MESSAGES = [
  { emoji: '🍕', text: 'Dacă nu mâncăm minimum 3 pizza pe zi, am eșuat ca grup.', author: 'Regulamentul Intern Anzio' },
  { emoji: '☕', text: 'Paul va cronometra câte espresso bea fiecare. E un experiment. Sau o obsesie.', author: 'Intelligence Report' },
  { emoji: '🔧', text: 'Cornel va încerca să repare ceva. Nu știm ce. Dar va repara.', author: 'Predicție SIA' },
  { emoji: '🇮🇹', text: 'Daniel va insista că el e singurul care vorbește italiana "corect". Ceilalți vor gesticula mai tare.', author: 'Analiza Lingvistică' },
  { emoji: '👶', text: 'Medeea va fi singura care doarme suficient. Invidiem cu toții bebelușul.', author: 'Departamentul Somn' },
  { emoji: '📸', text: 'Roxana va avea 847 de poze în prima zi. Toate impecabile. Restul grupului: 3 selfie-uri neclare.', author: 'Statistici Instagram' },
  { emoji: '🏊', text: 'Amir va refuza să iasă din mare. Zi. De. Zi. E o certitudine, nu o predicție.', author: 'Departamentul Plajă' },
  { emoji: '🗣️', text: 'Aida va face recap la fiecare seară. Nimeni nu i-a cerut, dar toți vor asculta.', author: 'Serviciul de Informații' },
  { emoji: '💃', text: 'Angi va găsi un beach bar secret pe care "nimeni nu-l știe". Spoiler: toți turiștii sunt acolo.', author: 'Investigații' },
  { emoji: '🔥', text: 'Antonia va declara că e "plictisitor" cel puțin o dată pe zi. Apoi va râde cel mai tare.', author: 'Psihologie Adolescenți' },
  { emoji: '⚡', text: 'Riki va fi primul care acceptă orice provocare. Curajos? Da. Prudent? Nu. Legendar? Absolut.', author: 'Departamentul Curaj' },
  { emoji: '🦋', text: 'Lidia va dispărea misterios 2 ore și va reveni cu o poveste incredibilă.', author: 'Departamentul Aventură' },
  { emoji: '🍷', text: 'Ionuț va comanda cea mai scumpă sticlă de vin fără să clipească. "Viața e una singură, frate."', author: 'Academia Sommelier' },
  { emoji: '👑', text: 'Cristina va organiza totul. Chiar și lucrurile care nu trebuie organizate.', author: 'Management Department' },
  { emoji: '🏡', text: 'Anamaria va găti ceva "rapid" care va fi mai bun decât orice restaurant din Anzio.', author: 'Departamentul Culinar' },
  { emoji: '🏗️', text: 'Madalin va observa defecte structurale la toate clădirile. "Bine că nu am construit eu asta."', author: 'Inspecția Construcțiilor' },
  { emoji: '🌸', text: 'Paula va fi cea care mediază toate "disputele". Cu un zâmbet. Și răbdare infinită.', author: 'Departamentul Pace' },
  { emoji: '🌟', text: 'Adela va fi cea mai disciplinată din grup. Inclusiv părinții ei vor fi impresionați.', author: 'Raport Comportament' },
  { emoji: '⚔️', text: 'Cezar va transforma orice plajă într-un câmp de bătălie epic. Cu castele de nisip.', author: 'Departamentul Aventuri Junior' },
  { emoji: '🍝', text: 'După a 3-a zi, nimeni nu va mai putea pronunța cuvântul "pasta" fără să gemă de fericire.', author: 'Cercetare Gastronomică' },
  { emoji: '🌅', text: 'Vor fi cel puțin 200 de poze cu același apus. Fiecare va zice "asta e cea mai frumoasă".', author: 'Departamentul Fotografie' },
];

const MOTIVATION_MESSAGES = [
  { emoji: '🌅', text: 'Într-o zi vei privi apusul din Anzio și vei ști: am făcut alegerea perfectă.', type: 'inspirational' },
  { emoji: '🇮🇹', text: 'Italia nu e doar o destinație. E o stare de spirit. Și noi o merităm din plin.', type: 'inspirational' },
  { emoji: '⏰', text: 'Fiecare secundă din countdown ne aduce mai aproape de plajă, paste și dolce far niente.', type: 'countdown' },
  { emoji: '👨‍👩‍👧‍👦', text: '17 persoane, 5 familii, 1 misiune: să facem cea mai epică vacanță din istorie.', type: 'team' },
  { emoji: '🍝', text: 'Nu contează câte porții de pasta mâncăm. Contează că le mâncăm ÎMPREUNĂ.', type: 'food' },
  { emoji: '🌊', text: 'Marea Tireniană ne așteaptă. Cu briza ei, cu valurile ei, cu toate secretele ei.', type: 'nature' },
  { emoji: '☀️', text: 'Soarele italian are altă energie. Se simte. Se trăiește. Se bronzează (atenție la SPF).', type: 'fun' },
  { emoji: '🍷', text: 'La Anzio, vinul e un mod de comunicare. Un pahar = un "Bună!". Doi = o prietenie pe viață.', type: 'fun' },
  { emoji: '📅', text: 'Fiecare zi va fi o aventură nouă. 10 zile. 10 capitole dintr-o poveste legendară.', type: 'inspirational' },
  { emoji: '🤌', text: 'Până la Anzio, exersează gesticulatul. În Italia, mâinile vorbesc mai tare ca gura.', type: 'tip' },
  { emoji: '🏖️', text: 'Casa pe plajă cu mic dejun inclus. Trebuie să îți mai spun ceva ca să te conving?', type: 'practical' },
  { emoji: '💪', text: 'Suntem echipa perfectă. Unii planificăm, alții improvizăm, toți ne distrăm.', type: 'team' },
  { emoji: '🎯', text: 'La sfârșit de vacanță, singura întrebare va fi: "Când revenim?" Nu "dacă".', type: 'inspirational' },
  { emoji: '🌴', text: 'Dolce far niente — arta de a nu face nimic italian style. Suntem gata să o perfecționăm.', type: 'tip' },
  { emoji: '🎶', text: 'Serile pe terasă, cu muzică, vin, și râsete. Ăsta e endgame-ul vieții.', type: 'fun' },
  { emoji: '🤝', text: 'Nu-s doar 10 zile de vacanță. Sunt 10 zile de amintiri care vor dura o viață.', type: 'inspirational' },
];

function switchCrewTab(tabName) {
  document.querySelectorAll('.crew-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === tabName);
  });
  document.querySelectorAll('.crew-tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `tab-${tabName}`);
  });
}

function renderCrewGrid() {
  const grid = document.getElementById('crew-grid');
  if (!grid) return;

  const families = {};
  PEOPLE.forEach(p => {
    if (!families[p.family]) families[p.family] = [];
    families[p.family].push(p);
  });

  // Shuffle family order on each render
  const familyEntries = Object.entries(families).sort(() => Math.random() - 0.5);

  let html = '';
  familyEntries.forEach(([family, members]) => {
    html += `<div style="grid-column: 1 / -1;" class="font-mono text-xs text-stone-600 tracking-wider mt-4 mb-1 first:mt-0">FAMIGLIA ${family.toUpperCase()}</div>`;
    members.forEach(p => {
      html += `
        <div class="crew-card">
          <span class="crew-emoji">${p.emoji}</span>
          <div class="crew-info">
            <div class="crew-name">${p.country} ${p.name}</div>
            <div class="crew-trait">${p.trait}</div>
          </div>
        </div>`;
    });
  });
  grid.innerHTML = html;
}

function renderFunMessages() {
  const container = document.getElementById('fun-messages');
  if (!container) return;

  const msgs = [...FUN_MESSAGES].sort(() => Math.random() - 0.5);
  const accentColors = ['#22d3ee', '#f43f5e', '#a855f7', '#a3e635', '#38bdf8', '#fde68a'];

  let html = '<div class="space-y-3">';
  msgs.forEach((msg, i) => {
    const color = accentColors[i % accentColors.length];
    html += `
      <div class="message-card" style="--msg-accent: ${color};">
        <div class="flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">${msg.emoji}</span>
          <div>
            <p class="text-stone-300 text-sm">${msg.text}</p>
            <p class="text-stone-600 text-xs font-mono mt-1.5">— ${msg.author}</p>
          </div>
        </div>
      </div>`;
  });
  html += '</div>';
  html += `<button class="btn-anzio btn-secondary text-sm mt-4" onclick="renderFunMessages()">🔀 Shuffle Messages</button>`;
  container.innerHTML = html;
}

function renderMotivationMessages() {
  const container = document.getElementById('motivation-messages');
  if (!container) return;

  const typeColors = {
    inspirational: '#f59e0b',
    countdown: '#f43f5e',
    team: '#22d3ee',
    food: '#a3e635',
    nature: '#38bdf8',
    fun: '#a855f7',
    tip: '#fde68a',
    practical: '#f59e0b',
  };

  const typeLabels = {
    inspirational: '✨ INSPIRATIONAL',
    countdown: '⏰ COUNTDOWN',
    team: '👥 TEAM',
    food: '🍝 FOOD',
    nature: '🌊 NATURE',
    fun: '🎉 FUN',
    tip: '💡 TIP',
    practical: '🏖️ PRACTICAL',
  };

  let html = '<div class="space-y-3">';
  MOTIVATION_MESSAGES.forEach(msg => {
    const color = typeColors[msg.type] || '#f59e0b';
    const label = typeLabels[msg.type] || msg.type.toUpperCase();
    html += `
      <div class="message-card" style="--msg-accent: ${color};">
        <div class="flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">${msg.emoji}</span>
          <div>
            <p class="text-stone-300 text-sm">${msg.text}</p>
            <span class="font-mono text-xs px-2 py-0.5 rounded mt-1.5 inline-block" style="background: rgba(28,25,23,0.6); color: ${color};">${label}</span>
          </div>
        </div>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

function renderFamilyMap() {
  // Legacy — no longer used
}

function renderKinshipMap() {
  const container = document.getElementById('kinship-map');
  if (!container) return;

  // Funny one-liner definitions for each person
  const neuralDefs = {
    'Paul': 'Face spreadsheets despre spreadsheets. Caffè addict certificat.',
    'Roxana': '847 foto/zi. Toate impecabile. Restul: 3 selfie neclare.',
    'Adela': 'Mai disciplinata decat toti adultii combinati.',
    'Cezar': 'Ogni spiaggia = campo di battaglia epico.',
    'Ionut': 'Comanda il vino piu costoso senza battere ciglio.',
    'Cristina': 'Organizeaza inclusiv haosul. Especially haosul.',
    'Medeea': 'Singurul agent care doarme cat vrea. Invidiem cu totii.',
    'Lidia': 'Dispare 2 ore, revine cu povestea anului.',
    'Cornel': 'Repara tot. INCLUSIV ce nu e stricat.',
    'Anamaria': 'Gateste mai bine decat orice ristorante din Anzio.',
    'Antonia': '"E plictisitor" → rade cea mai tare din grup.',
    'Riki': 'Curaj maxim, darzenie infinita. Iubitul Antoniei.',
    'Amir': 'Nu iese din mare. Mai. Niciodata.',
    'Aida': 'Recap zilnic neautorizat. Vorbeste NON-STOP.',
    'Daniel': 'Singurul care vorbeste "adevărata italiana". Allegedly.',
    'Angi': 'Gaseste beach bar-uri secrete. Spoiler: toti turistii-s acolo.',
    'Madalin': 'Vede defecte structurale la orice cladire. "Bine ca n-am facut eu asta."',
    'Paula': 'Mediaza conflicte cu zambet zen. Rabdare infinita.',
  };

  // Node positions (viewBox 900x750)
  const nodes = [
    // Hub
    { id: 'hub', x: 450, y: 365, emoji: '🎯', name: 'ANZIO', color: '#f59e0b', r: 30, isHub: true },
    // Fam Soiman (gold)
    { id: 'paul', x: 185, y: 115, emoji: '☕', name: 'Paul', color: '#f59e0b', family: 'Soiman' },
    { id: 'roxana', x: 315, y: 95, emoji: '🌺', name: 'Roxana', color: '#f59e0b', family: 'Soiman' },
    { id: 'adela', x: 145, y: 215, emoji: '🌟', name: 'Adela', color: '#f59e0b', family: 'Soiman' },
    { id: 'cezar', x: 270, y: 210, emoji: '⚔️', name: 'Cezar', color: '#f59e0b', family: 'Soiman' },
    // Fam Duma (coral/red)
    { id: 'anamaria', x: 585, y: 100, emoji: '🏡', name: 'Anamaria', color: '#f43f5e', family: 'Duma' },
    { id: 'cornel', x: 730, y: 115, emoji: '🔧', name: 'Cornel', color: '#f43f5e', family: 'Duma' },
    { id: 'antonia', x: 620, y: 210, emoji: '🔥', name: 'Antonia', color: '#f43f5e', family: 'Duma' },
    { id: 'amir', x: 745, y: 205, emoji: '🚀', name: 'Amir', color: '#f43f5e', family: 'Duma' },
    { id: 'aida', x: 530, y: 220, emoji: '🗣️', name: 'Aida', color: '#f43f5e', family: 'Duma' },
    // Riki — iubitul Antoniei (agent independent, legat de Antonia)
    { id: 'riki', x: 635, y: 310, emoji: '⚡', name: 'Riki', color: '#fb923c', family: 'Iubitul Antoniei' },
    // Fam Cochiorca — Daniel & Angi (purple)
    { id: 'daniel', x: 120, y: 490, emoji: '🇮🇹', name: 'Daniel', color: '#a855f7', family: 'Cochiorca' },
    { id: 'angi', x: 70, y: 590, emoji: '💃', name: 'Angi', color: '#a855f7', family: 'Cochiorca' },
    // Fam Cochiorca — Cristina & Ionut (cyan)
    { id: 'cristina', x: 340, y: 560, emoji: '👑', name: 'Cristina', color: '#22d3ee', family: 'Beta' },
    { id: 'ionut', x: 430, y: 620, emoji: '💰', name: 'Ionut', color: '#22d3ee', family: 'Beta' },
    { id: 'medeea', x: 510, y: 570, emoji: '👶', name: 'Medeea', color: '#22d3ee', family: 'Beta' },
    // Lidia (sky blue, solo)
    { id: 'lidia', x: 240, y: 470, emoji: '🦋', name: 'Lidia', color: '#38bdf8', family: 'Solo' },
    // Fam Cochiorca — Madalin & Paula (green)
    { id: 'madalin', x: 680, y: 490, emoji: '🏗️', name: 'Madalin', color: '#a3e635', family: 'Cochiorca-M' },
    { id: 'paula', x: 770, y: 570, emoji: '🌸', name: 'Paula', color: '#a3e635', family: 'Cochiorca-M' },
  ];

  // Connections
  const lines = [
    // Hub spokes — ALL 18 agents connected to ANZIO
    { from: 'hub', to: 'paul', type: 'hub' }, { from: 'hub', to: 'roxana', type: 'hub' },
    { from: 'hub', to: 'adela', type: 'hub' }, { from: 'hub', to: 'cezar', type: 'hub' },
    { from: 'hub', to: 'anamaria', type: 'hub' }, { from: 'hub', to: 'cornel', type: 'hub' },
    { from: 'hub', to: 'antonia', type: 'hub' }, { from: 'hub', to: 'amir', type: 'hub' },
    { from: 'hub', to: 'aida', type: 'hub' },
    { from: 'hub', to: 'riki', type: 'hub' },
    { from: 'hub', to: 'daniel', type: 'hub' }, { from: 'hub', to: 'angi', type: 'hub' },
    { from: 'hub', to: 'cristina', type: 'hub' }, { from: 'hub', to: 'ionut', type: 'hub' },
    { from: 'hub', to: 'medeea', type: 'hub' },
    { from: 'hub', to: 'lidia', type: 'hub' },
    { from: 'hub', to: 'madalin', type: 'hub' }, { from: 'hub', to: 'paula', type: 'hub' },
    // Couples
    { from: 'paul', to: 'roxana', type: 'couple', label: '💍' },
    { from: 'cornel', to: 'anamaria', type: 'couple', label: '💍' },
    { from: 'riki', to: 'antonia', type: 'couple', label: '❤️' },
    { from: 'daniel', to: 'angi', type: 'couple', label: '❤️' },
    { from: 'cristina', to: 'ionut', type: 'couple', label: '💍' },
    { from: 'madalin', to: 'paula', type: 'couple', label: '❤️' },
    // Parent-child — BOTH parents connected to EACH child
    { from: 'paul', to: 'adela', type: 'child' }, { from: 'roxana', to: 'adela', type: 'child' },
    { from: 'paul', to: 'cezar', type: 'child' }, { from: 'roxana', to: 'cezar', type: 'child' },
    { from: 'anamaria', to: 'antonia', type: 'child' }, { from: 'cornel', to: 'antonia', type: 'child' },
    { from: 'anamaria', to: 'amir', type: 'child' }, { from: 'cornel', to: 'amir', type: 'child' },
    { from: 'anamaria', to: 'aida', type: 'child' }, { from: 'cornel', to: 'aida', type: 'child' },
    { from: 'cristina', to: 'medeea', type: 'child' }, { from: 'ionut', to: 'medeea', type: 'child' },
    // Siblings — Cochiorca 4 (ALL pairs)
    { from: 'daniel', to: 'cristina', type: 'sibling', label: 'frati' },
    { from: 'daniel', to: 'lidia', type: 'sibling', label: 'frati' },
    { from: 'daniel', to: 'madalin', type: 'sibling', label: 'frati' },
    { from: 'cristina', to: 'lidia', type: 'sibling', label: 'surori' },
    { from: 'cristina', to: 'madalin', type: 'sibling', label: 'frati' },
    { from: 'lidia', to: 'madalin', type: 'sibling', label: 'frati' },
    // Siblings — Soiman/Duma
    { from: 'paul', to: 'anamaria', type: 'sibling', label: 'frate+sora' },
    // Cousins (the web!)
    { from: 'paul', to: 'daniel', type: 'cousin' },
    { from: 'paul', to: 'cristina', type: 'cousin' },
    { from: 'paul', to: 'lidia', type: 'cousin' },
    { from: 'paul', to: 'madalin', type: 'cousin' },
    { from: 'anamaria', to: 'daniel', type: 'cousin' },
    { from: 'anamaria', to: 'cristina', type: 'cousin' },
    { from: 'anamaria', to: 'lidia', type: 'cousin' },
    { from: 'anamaria', to: 'madalin', type: 'cousin' },
  ];

  const nodeMap = {};
  nodes.forEach(n => nodeMap[n.id] = n);

  // Render line styles
  const lineStyles = {
    hub: { stroke: '#44403c', width: 1, dash: '3,6', opacity: 0.25 },
    couple: { stroke: '#f43f5e', width: 2.5, dash: '', opacity: 0.6 },
    child: { stroke: '#a8a29e', width: 1.5, dash: '', opacity: 0.4 },
    sibling: { stroke: '#a855f7', width: 2, dash: '6,4', opacity: 0.45 },
    cousin: { stroke: '#22d3ee', width: 1, dash: '2,5', opacity: 0.2 },
  };

  // Build SVG
  let svgLines = '';
  let svgLabels = '';
  lines.forEach((l, i) => {
    const a = nodeMap[l.from], b = nodeMap[l.to];
    if (!a || !b) return;
    const s = lineStyles[l.type] || lineStyles.hub;
    svgLines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${s.stroke}" stroke-width="${s.width}" stroke-dasharray="${s.dash}" opacity="${s.opacity}" class="neural-conn"/>`;
    if (l.label) {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      svgLabels += `<text x="${mx}" y="${my}" text-anchor="middle" fill="${s.stroke}" font-size="10" opacity="0.7">${l.label}</text>`;
    }
  });

  let svgNodes = '';
  nodes.forEach(n => {
    const r = n.r || 22;
    const def = neuralDefs[n.name] || '';
    // Outer glow
    svgNodes += `<circle cx="${n.x}" cy="${n.y}" r="${r + 8}" fill="${n.color}" opacity="0.07" class="neural-glow"/>`;
    // Node circle
    svgNodes += `<circle cx="${n.x}" cy="${n.y}" r="${r}" fill="rgba(28,25,23,0.9)" stroke="${n.color}" stroke-width="${n.isHub ? 2.5 : 1.5}" class="neural-circle"/>`;
    // Emoji
    svgNodes += `<text x="${n.x}" y="${n.y + 1}" text-anchor="middle" dominant-baseline="central" font-size="${n.isHub ? 20 : 16}">${n.emoji}</text>`;
    // Name below
    svgNodes += `<text x="${n.x}" y="${n.y + r + 13}" text-anchor="middle" fill="${n.color}" font-size="${n.isHub ? 11 : 9}" font-weight="700" font-family="'Space Grotesk',sans-serif">${n.name}</text>`;
    // Funny def (even smaller, below name)
    if (def && !n.isHub) {
      const maxChars = 30;
      const words = def.split(' ');
      let line1 = '', line2 = '';
      words.forEach(w => {
        if ((line1 + ' ' + w).trim().length <= maxChars && !line2) {
          line1 = (line1 + ' ' + w).trim();
        } else {
          line2 = (line2 + ' ' + w).trim();
        }
      });
      svgNodes += `<text x="${n.x}" y="${n.y + r + 24}" text-anchor="middle" fill="#78716c" font-size="6.5" font-family="'JetBrains Mono',monospace">${line1}</text>`;
      if (line2) {
        svgNodes += `<text x="${n.x}" y="${n.y + r + 32}" text-anchor="middle" fill="#78716c" font-size="6.5" font-family="'JetBrains Mono',monospace">${line2}</text>`;
      }
    }
    if (n.isHub) {
      svgNodes += `<text x="${n.x}" y="${n.y + r + 23}" text-anchor="middle" fill="#78716c" font-size="7" font-family="'JetBrains Mono',monospace">18 agenti &#x2022; 5 famiglie &#x2022; 3 paesi</text>`;
    }
  });

  // Family group backgrounds
  let svgGroups = '';
  // Soiman group
  svgGroups += `<rect x="95" y="60" width="270" height="210" rx="20" fill="#f59e0b" opacity="0.03" stroke="#f59e0b" stroke-width="0.5" stroke-dasharray="4,4" opacity="0.1"/>`;
  svgGroups += `<text x="230" y="78" text-anchor="middle" fill="#f59e0b" opacity="0.3" font-size="8" font-family="'JetBrains Mono',monospace">FAM. SOIMAN 🇷🇴</text>`;
  // Duma group
  svgGroups += `<rect x="485" y="60" width="310" height="210" rx="20" fill="#f43f5e" opacity="0.03" stroke="#f43f5e" stroke-width="0.5" stroke-dasharray="4,4" opacity="0.1"/>`;
  svgGroups += `<text x="640" y="78" text-anchor="middle" fill="#f43f5e" opacity="0.3" font-size="8" font-family="'JetBrains Mono',monospace">FAM. DUMA 🇷🇴</text>`;
  // Cochiorca bottom group
  svgGroups += `<rect x="30" y="435" width="800" height="220" rx="20" fill="#a855f7" opacity="0.02" stroke="#a855f7" stroke-width="0.5" stroke-dasharray="4,4" opacity="0.06"/>`;
  svgGroups += `<text x="450" y="452" text-anchor="middle" fill="#a855f7" opacity="0.25" font-size="8" font-family="'JetBrains Mono',monospace">RETEAUA COCHIORCA — 4 frati, 3 tari, 1 missione 🇮🇹🇬🇧�🇹</text>`;

  // Legend — bigger, more visible
  // Legend moved to HTML below the SVG

  // Funny observations as floating labels
  const observations = `
    <text x="400" y="300" text-anchor="middle" fill="#44403c" font-size="7" font-family="'JetBrains Mono',monospace" opacity="0.5">&#x2191; frate + sora - same gene pool, complet diferiti &#x2191;</text>
    <text x="450" y="500" text-anchor="middle" fill="#44403c" font-size="6.5" font-family="'JetBrains Mono',monospace" opacity="0.4">&#x2190; 4 frati Cochiorca dispersati pe 3 continente. Reunion at Anzio. &#x2192;</text>
    <text x="780" y="670" text-anchor="end" fill="#44403c" font-size="6" font-family="'JetBrains Mono',monospace" opacity="0.35">&#x00A9; Soiman Intelligence Agency</text>
  `;

  container.innerHTML = `
    <div class="neural-map-wrapper">
      <div class="text-center mb-4">
        <span class="font-mono text-xs text-stone-600 tracking-wider">&#x1F9E0; MAPPA NEURALE FAMILIARE</span>
        <p class="text-stone-500 text-xs mt-1 italic">Il network piu complicato del Mediterraneo — 18 nodi, infinite connessioni, zero logica</p>
      </div>
      <div class="neural-svg-container" id="neural-svg-container" style="position:relative;overflow:hidden;touch-action:none;">
        <div id="neural-controls" style="position:absolute;top:8px;right:8px;z-index:20;display:flex;flex-direction:column;gap:4px;pointer-events:auto;">
          <button onclick="zoomNeuralMap(1.3)" style="width:32px;height:32px;border-radius:6px;background:rgba(28,25,23,0.95);border:1px solid rgba(245,158,11,0.3);color:#fde68a;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;user-select:none;" title="Zoom In">+</button>
          <button onclick="zoomNeuralMap(0.7)" style="width:32px;height:32px;border-radius:6px;background:rgba(28,25,23,0.95);border:1px solid rgba(245,158,11,0.3);color:#fde68a;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;user-select:none;" title="Zoom Out">−</button>
          <button onclick="resetNeuralZoom()" style="width:32px;height:32px;border-radius:6px;background:rgba(28,25,23,0.95);border:1px solid rgba(245,158,11,0.3);color:#fde68a;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;user-select:none;" title="Reset">⟲</button>
        </div>
        <div id="neural-transform-layer" style="transform-origin:0 0;will-change:transform;">
          <svg class="neural-svg" id="neural-svg" viewBox="0 0 900 750" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="neuralGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            ${svgGroups}
            ${svgLines}
            ${svgLabels}
            ${svgNodes}
            ${observations}
          </svg>
        </div>
      </div>
      <div class="neural-legend-bar">
        <span style="color:#78716c;font-family:'Space Grotesk',sans-serif;font-size:0.6rem;font-weight:700;">LEGENDA:</span>
        <span class="neural-legend-item"><span class="legend-line" style="background:#f43f5e;opacity:0.7;"></span> Cuplu</span>
        <span class="neural-legend-item"><span class="legend-line" style="background:none;border-top:2.5px dashed #a855f7;opacity:0.7;"></span> Fra\u021bi</span>
        <span class="neural-legend-item"><span class="legend-line" style="background:none;border-top:1.5px dotted #22d3ee;opacity:0.7;"></span> Veri</span>
        <span class="neural-legend-item"><span class="legend-line" style="background:#a8a29e;opacity:0.6;"></span> P\u0103rinte\u2192Copil</span>
        <span class="neural-legend-item"><span style="width:8px;height:8px;border-radius:50%;border:1.5px dashed #44403c;flex-shrink:0;"></span> Hub</span>
      </div>
      <div class="neural-hint">🔍 Pinch / scroll pentru zoom · Drag pentru pan · Butoane +/- în colț</div>
      <div class="neural-stats-bar">
        <span>&#x1F1F7;&#x1F1F4; Romania: 9</span>
        <span>&#x1F1EC;&#x1F1E7; UK: 4</span>
        <span>&#x1F1EE;&#x1F1F9; Italia: 4</span>
        <span>&#x1F476; TBD: 1</span>
        <span>&#x2615; Espresso addicts: 11</span>
        <span>&#x1F4CD; Reunion: Anzio 2026</span>
      </div>
    </div>
  `;
}

// Neural map zoom controls
let neuralZoomLevel = 1;
let neuralPanX = 0;
let neuralPanY = 0;

function zoomNeuralMap(factor, centerX, centerY) {
  const layer = document.getElementById('neural-transform-layer');
  const container = document.getElementById('neural-svg-container');
  if (!layer || !container) return;
  const oldZoom = neuralZoomLevel;
  neuralZoomLevel *= factor;
  neuralZoomLevel = Math.max(0.3, Math.min(5, neuralZoomLevel));
  // Default to container center if no zoom point specified
  if (centerX === undefined || centerY === undefined) {
    const rect = container.getBoundingClientRect();
    centerX = rect.width / 2;
    centerY = rect.height / 2;
  }
  // Zoom toward the specified point
  neuralPanX = centerX - (centerX - neuralPanX) * (neuralZoomLevel / oldZoom);
  neuralPanY = centerY - (centerY - neuralPanY) * (neuralZoomLevel / oldZoom);
  applyNeuralTransform();
}
function resetNeuralZoom() {
  const layer = document.getElementById('neural-transform-layer');
  if (!layer) return;
  neuralZoomLevel = 1;
  neuralPanX = 0;
  neuralPanY = 0;
  applyNeuralTransform();
}
function applyNeuralTransform() {
  const layer = document.getElementById('neural-transform-layer');
  if (!layer) return;
  layer.style.transform = `translate(${neuralPanX}px, ${neuralPanY}px) scale(${neuralZoomLevel})`;
}

function initNeuralDrag() {
  setTimeout(() => {
    const container = document.getElementById('neural-svg-container');
    if (!container) return;

    // --- Mouse drag (no modifier key needed) ---
    let isDragging = false;
    let didDrag = false;
    let startX = 0, startY = 0;
    let startPanX = 0, startPanY = 0;

    container.addEventListener('mousedown', (e) => {
      if (e.button !== 0 && e.button !== 1) return; // left or middle
      // Don't intercept clicks on the control buttons
      if (e.target.closest('#neural-controls')) return;
      e.preventDefault();
      isDragging = true;
      didDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      startPanX = neuralPanX;
      startPanY = neuralPanY;
      container.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didDrag = true;
      neuralPanX = startPanX + dx;
      neuralPanY = startPanY + dy;
      applyNeuralTransform();
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        container.style.cursor = 'grab';
      }
    });

    container.style.cursor = 'grab';

    // --- Touch: 1-finger drag + 2-finger pinch-to-zoom ---
    let activeTouches = 0;
    let touchStartX = 0, touchStartY = 0;
    let touchStartPanX = 0, touchStartPanY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let pinchCenterX = 0, pinchCenterY = 0;

    function getTouchDist(t) {
      const dx = t[0].clientX - t[1].clientX;
      const dy = t[0].clientY - t[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }

    container.addEventListener('touchstart', (e) => {
      if (e.target.closest('#neural-controls')) return;
      activeTouches = e.touches.length;

      if (activeTouches === 1) {
        // 1-finger drag
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartPanX = neuralPanX;
        touchStartPanY = neuralPanY;
      } else if (activeTouches >= 2) {
        // 2-finger pinch + pan
        e.preventDefault();
        pinchStartDist = getTouchDist(e.touches);
        pinchStartZoom = neuralZoomLevel;
        pinchCenterX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        pinchCenterY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        touchStartX = pinchCenterX;
        touchStartY = pinchCenterY;
        touchStartPanX = neuralPanX;
        touchStartPanY = neuralPanY;
      }
    }, { passive: false });

    container.addEventListener('touchmove', (e) => {
      if (e.target.closest('#neural-controls')) return;
      activeTouches = e.touches.length;

      if (activeTouches === 1) {
        // 1-finger drag
        e.preventDefault();
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        neuralPanX = touchStartPanX + dx;
        neuralPanY = touchStartPanY + dy;
        applyNeuralTransform();
      } else if (activeTouches >= 2) {
        // Pinch zoom + pan
        e.preventDefault();
        const newDist = getTouchDist(e.touches);
        const scale = newDist / pinchStartDist;
        const oldZoom = neuralZoomLevel;
        neuralZoomLevel = Math.max(0.3, Math.min(5, pinchStartZoom * scale));

        // Pan with the center of the two fingers
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;

        // Get container rect for zoom centering
        const rect = container.getBoundingClientRect();
        const zoomPointX = cx - rect.left;
        const zoomPointY = cy - rect.top;

        // Adjust pan so zoom is centered on pinch midpoint
        neuralPanX = touchStartPanX + (cx - touchStartX) + zoomPointX * (1 - neuralZoomLevel / pinchStartZoom);
        neuralPanY = touchStartPanY + (cy - touchStartY) + zoomPointY * (1 - neuralZoomLevel / pinchStartZoom);

        applyNeuralTransform();
      }
    }, { passive: false });

    container.addEventListener('touchend', (e) => {
      activeTouches = e.touches.length;
      // If returning from 2-finger to 1-finger, re-anchor
      if (activeTouches === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartPanX = neuralPanX;
        touchStartPanY = neuralPanY;
      }
    });

    // --- Mouse wheel zoom (no Ctrl needed) ---
    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.15 : 0.87;
      zoomNeuralMap(factor, mouseX, mouseY);
    }, { passive: false });
  }, 500);
}


function initCrewTabs() {
  renderCrewGrid();
  renderKinshipMap();
  renderFunMessages();
  renderMotivationMessages();
}
