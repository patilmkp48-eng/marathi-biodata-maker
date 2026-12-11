// Built-in Marathi Phonetic Transliteration + Biodata Dictionary + Optional Online Suggestions

const COMMON_MARATHI_WORDS: Record<string, string[]> = {
  // Honorifics & common words
  shri: ['श्री', 'श्री.'],
  shree: ['श्री'],
  sau: ['सौ.', 'सौ'],
  ku: ['कु.', 'कु'],
  chi: ['चि.', 'चि'],
  mr: ['श्री.'],
  mrs: ['सौ.'],
  miss: ['कु.'],
  naav: ['नाव'],
  nav: ['नाव'],
  janma: ['जन्म'],
  tarikh: ['तारीख'],
  vel: ['वेळ'],
  thikan: ['ठिकाण'],
  unchi: ['उंची'],
  rang: ['रंग'],
  gora: ['गोरा'],
  nimgora: ['निमगोरा'],
  savala: ['सावळा'],
  gahuwvarna: ['गहूवर्ण'],
  avivahit: ['अविवाहित'],
  vivahit: ['विवाहित'],
  shakahari: ['शाकाहारी'],
  mansahari: ['मांसाहारी'],
  nirvyasani: ['निर्व्यसनी'],
  nahi: ['नाही'],
  aahe: ['आहे'],
  ahe: ['आहे'],
  saumya: ['सौम्य'],
  gruhini: ['गृहिणी'],
  grahini: ['गृहिणी'],
  sheti: ['शेती'],
  shetkari: ['शेतकरी'],
  vyavasay: ['व्यवसाय'],
  vyavsay: ['व्यवसाय'],
  nokari: ['नोकरी'],
  naukri: ['नोकरी'],
  shaskiy: ['शासकीय'],
  adhikari: ['अधिकारी'],
  shikshak: ['शिक्षक'],
  shikshika: ['शिक्षिका'],
  bhau: ['भाऊ'],
  bahin: ['बहीण'],
  mama: ['मामा'],
  aajol: ['आजोळ'],
  ajol: ['आजोळ'],
  varsh: ['वर्षे', 'वर्ष'],
  varshe: ['वर्षे'],
  foot: ['फूट'],
  inch: ['इंच'],
  lakh: ['लाख'],
  prati: ['प्रति'],
  sakali: ['सकाळी'],
  dupari: ['दुपारी'],
  sandhyakali: ['संध्याकाळी'],
  ratri: ['रात्री'],
  vajun: ['वाजून'],
  minite: ['मिनिटे'],
  mintane: ['मिनिटांनी'],
  ra: ['रा.'],
  ji: ['जि.'],
  ta: ['ता.'],
  gaav: ['गाव'],
  gav: ['गाव'],
  patta: ['पत्ता'],
  apeksha: ['अपेक्षा'],
  sushikshit: ['सुशिक्षित'],
  uchchashikshit: ['उच्चशिक्षित'],
  samajutdar: ['समजूतदार'],
  susanskrut: ['सुसंस्कृत'],
  kutumb: ['कुटुंब'],
  var: ['वर'],
  vadhu: ['वधू'],
  swataha: ['स्वतःचा'],

  // Religions, castes, gotras, devaks, kuldaivat
  hindu: ['हिंदू'],
  maratha: ['मराठा'],
  kuli: ['कुळी'],
  brahman: ['ब्राह्मण'],
  deshastha: ['देशस्थ'],
  kokanastha: ['कोकणस्थ'],
  chitpavan: ['चित्पावन'],
  karhade: ['कऱ्हाडे'],
  kunbi: ['कुणबी'],
  mali: ['माळी'],
  dhangar: ['धनगर'],
  vanjari: ['वंजारी'],
  lingayat: ['लिंगायत'],
  jain: ['जैन'],
  buddha: ['बौद्ध'],
  bauddh: ['बौद्ध'],
  ckp: ['सी.के.पी.'],
  sonar: ['सोनार'],
  shimpi: ['शिंपी'],
  teli: ['तेली'],
  nhavi: ['न्हावी'],
  sutar: ['सुतार'],
  lohar: ['लोहार'],
  kumbhar: ['कुंभार'],
  agri: ['आगरी'],
  koli: ['कोळी'],
  bhandari: ['भंडारी'],
  kashyap: ['कश्यप'],
  bharadwaj: ['भारद्वाज'],
  atri: ['अत्रि'],
  vasishtha: ['वसिष्ठ'],
  vishwamitra: ['विश्वामित्र'],
  jamadagni: ['जमदग्नी'],
  gautam: ['गौतम'],
  kaushik: ['कौशिक'],
  shandilya: ['शांडिल्य'],
  gargya: ['गार्ग्य'],
  panchapallav: ['पंचपल्लव'],
  suryaphul: ['सूर्यफूल'],
  vad: ['वड'],
  pimpal: ['पिंपळ'],
  umbar: ['उंबर'],
  tuljabhavani: ['तुळजाभवानी'],
  tuljapur: ['तुळजापूर'],
  khandoba: ['खंडोबा'],
  jejuri: ['जेजुरी'],
  mahalaxmi: ['महालक्ष्मी'],
  ambabai: ['अंबाबाई'],
  jotiba: ['जोतिबा'],
  vitthal: ['विठ्ठल'],
  pandharpur: ['पंढरपूर'],
  ganpati: ['गणपती'],
  swami: ['स्वामी'],
  samarth: ['समर्थ'],

  // Cities & districts of Maharashtra
  maharashtra: ['महाराष्ट्र'],
  pune: ['पुणे'],
  mumbai: ['मुंबई'],
  nashik: ['नाशिक'],
  nagpur: ['नागपूर'],
  satara: ['सातारा'],
  sangli: ['सांगली'],
  kolhapur: ['कोल्हापूर'],
  solapur: ['सोलापूर'],
  ahmednagar: ['अहमदनगर'],
  ahilyanagar: ['अहिल्यानगर'],
  aurangabad: ['छत्रपती संभाजीनगर', 'औरंगाबाद'],
  sambhajinagar: ['छत्रपती संभाजीनगर'],
  jalgaon: ['जळगाव'],
  dhule: ['धुळे'],
  nandurbar: ['नंदुरबार'],
  thane: ['ठाणे'],
  kalyan: ['कल्याण'],
  dombivli: ['डोंबिवली'],
  panvel: ['पनवेल'],
  raigad: ['रायगड'],
  ratnagiri: ['रत्नागिरी'],
  sindhudurg: ['सिंधुदुर्ग'],
  amravati: ['अमरावती'],
  akola: ['अकोला'],
  buldhana: ['बुलढाणा'],
  yavatmal: ['यवतमाळ'],
  washim: ['वाशिम'],
  wardha: ['वर्धा'],
  chandrapur: ['चंद्रपूर'],
  gondia: ['गोंदिया'],
  bhandara: ['भंडारा'],
  gadchiroli: ['गडचिरोली'],
  nanded: ['नांदेड'],
  latur: ['लातूर'],
  osmanabad: ['धाराशिव', 'उस्मानाबाद'],
  dharashiv: ['धाराशिव'],
  beed: ['बीड'],
  parbhani: ['परभणी'],
  hingoli: ['हिंगोली'],
  jalna: ['जालना'],
  karad: ['कराड'],
  baramati: ['बारामती'],
  ichalkaranji: ['इचलकरंजी'],
  miraj: ['मिरज'],
  pimpri: ['पिंपरी'],
  chinchwad: ['चिंचवड'],
  kothrud: ['कोथरूड'],
  hinjewadi: ['हिंजवडी'],
  bengaluru: ['बेंगळुरू'],
  bangalore: ['बंगळुरू'],
  hyderabad: ['हैदराबाद'],
  delhi: ['दिल्ली'],

  // Common Marathi Surnames & First Names
  patil: ['पाटील', 'पाटिल'],
  deshmukh: ['देशमुख'],
  kulkarni: ['कुलकर्णी'],
  deshpande: ['देशपांडे'],
  joshi: ['जोशी'],
  shinde: ['शिंदे'],
  jadhav: ['जाधव'],
  pawar: ['पवार'],
  kadam: ['कदम'],
  chavan: ['चव्हाण'],
  sawant: ['सावंत'],
  bhosale: ['भोसले'],
  more: ['मोरे'],
  gaikwad: ['गायकवाड'],
  mane: ['माने'],
  salunkhe: ['साळुंखे'],
  jagtap: ['जगताप'],
  thorat: ['थोरात'],
  nikam: ['निकम'],
  kale: ['काळे'],
  sharma: ['शर्मा'],
  gokhale: ['गोखले'],
  apte: ['आपटे'],
  bhide: ['भिडे'],
  phadke: ['फडके'],
  patwardhan: ['पटवर्धन'],
  karve: ['कर्वे'],
  chiplunkar: ['चिपळूणकर'],
  naik: ['नाईक'],
  kamble: ['कांबळे'],
  waghmare: ['वाघमारे'],
  wagh: ['वाघ'],
  borse: ['बोरसे'],
  ahirrao: ['अहिरराव'],
  sonawane: ['सोनवणे'],
  chaudhari: ['चौधरी'],
  mahajan: ['महाजन'],
  suryawanshi: ['सूर्यवंशी'],
  raut: ['राऊत'],
  mhatre: ['म्हात्रे'],
  thakur: ['ठाकूर'],
  shelar: ['शेलार'],
  kharat: ['खरात'],
  ingle: ['इंगळे'],
  desai: ['देसाई'],
  rane: ['राणे'],
  parab: ['परब'],
  tawde: ['तावडे'],
  gawande: ['गवंडे'],
  dabhade: ['दाभाडे'],
  shirsath: ['शिरसाठ'],
  babar: ['बाबर'],
  nalawade: ['नलवडे'],
  gadkari: ['गडकरी'],
  purva: ['पूर्वा'],
  poorva: ['पूर्वा'],
  atharva: ['अथर्व'],
  atharv: ['अथर्व'],
  rajesh: ['राजेश'],
  sandeep: ['संदीप'],
  sandip: ['संदीप'],
  sunita: ['सुनिता'],
  vaishali: ['वैशाली'],
  prakash: ['प्रकाश'],
  prakashrao: ['प्रकाशराव'],
  dilip: ['दिलीप'],
  diliprao: ['दिलीपराव'],
  vasant: ['वसंत'],
  vasantrao: ['वसंतराव'],
  prabhakar: ['प्रभाकर'],
  suresh: ['सुरेश'],
  mahesh: ['महेश'],
  ramesh: ['रमेश'],
  ganesh: ['गणेश'],
  sachin: ['सचिन'],
  sagar: ['सागर'],
  rohit: ['रोहित'],
  rahul: ['राहुल'],
  amey: ['अमेय'],
  omkar: ['ओंकार'],
  pranav: ['प्रणव'],
  akshay: ['अक्षय'],
  nikhil: ['निखिल'],
  sanket: ['संकेत'],
  rushikesh: ['ऋषिकेश'],
  hrishikesh: ['हृषिकेश'],
  shreyas: ['श्रेयस'],
  shubham: ['शुभम'],
  sneha: ['स्नेहा'],
  snehal: ['स्नेहल'],
  priyanka: ['प्रियांका'],
  pooja: ['पूजा'],
  puja: ['पूजा'],
  rutuja: ['ऋतुजा'],
  sayali: ['सायली'],
  tejaswini: ['तेजस्विनी'],
  prajakta: ['प्राजक्ता'],
  manasi: ['मानसी'],
  ananya: ['अनन्या'],
  vaibhavi: ['वैभवी'],
  sakshi: ['साक्षी'],
  pallavi: ['पल्लवी'],
  sujata: ['सुजाता'],
  archana: ['अर्चना'],
  anjali: ['अंजली'],
  kaveri: ['कावेरी'],
  shraddha: ['श्रद्धा'],
  shweta: ['श्वेता'],

  // Education & Professions
  engineer: ['इंजिनिअर', 'अभियंता'],
  software: ['सॉफ्टवेअर'],
  computer: ['कॉम्प्युटर', 'संगणक'],
  mechanical: ['मेकॅनिकल'],
  civil: ['सिव्हिल'],
  electrical: ['इलेक्ट्रिकल'],
  electronics: ['इलेक्ट्रॉनिक्स'],
  doctor: ['डॉक्टर'],
  advocate: ['वकील', 'अॅडव्होकेट'],
  manager: ['मॅनेजर'],
  developer: ['डेव्हलपर'],
  company: ['कंपनी'],
  bank: ['बँक'],
  vidyapith: ['विद्यापीठ'],
  university: ['विद्यापीठ'],
  college: ['महाविद्यालय', 'कॉलेज'],
  mahavidyalaya: ['महाविद्यालय'],
  shikshan: ['शिक्षण'],
  be: ['बी.ई.'],
  btech: ['बी.टेक.'],
  me: ['एम.ई.'],
  mtech: ['एम.टेक.'],
  mba: ['एम.बी.ए.'],
  mca: ['एम.सी.ए.'],
  bca: ['बी.सी.ए.'],
  bsc: ['बी.एस्सी.'],
  msc: ['एम.एस्सी.'],
  bcom: ['बी.कॉम.'],
  mcom: ['एम.कॉम.'],
  ba: ['बी.ए.'],
  ma: ['एम.ए.'],
  mbbs: ['एम.बी.बी.एस.'],
  md: ['एम.डी.'],
  bams: ['बी.ए.एम.एस.'],
  bhms: ['बी.एच.एम.एस.'],
  llb: ['एल.एल.बी.'],
  ca: ['सी.ए.'],
  iti: ['आय.टी.आय.'],
  diploma: ['डिप्लोमा'],
  graduate: ['पदवीधर'],
  tata: ['टाटा'],
  infosys: ['इन्फोसिस'],
  tcs: ['टी.सी.एस.'],
  wipro: ['विप्रो'],
  mahindra: ['महिंद्रा'],
  accenture: ['अॅक्सेंचर'],

  // Months in Marathi
  january: ['जानेवारी'],
  february: ['फेब्रुवारी'],
  march: ['मार्च'],
  april: ['एप्रिल'],
  may: ['मे'],
  june: ['जून'],
  july: ['जुलै'],
  august: ['ऑगस्ट'],
  september: ['सप्टेंबर'],
  october: ['ऑक्टोबर'],
  november: ['नोव्हेंबर'],
  december: ['डिसेंबर'],
};

const CONSONANTS: Array<[string, string]> = [
  ['ksh', 'क्ष'],
  ['dny', 'ज्ञ'],
  ['gny', 'ज्ञ'],
  ['chh', 'छ'],
  ['shr', 'श्र'],
  ['kh', 'ख'],
  ['gh', 'घ'],
  ['ng', 'ङ'],
  ['ch', 'च'],
  ['jh', 'झ'],
  ['th', 'थ'],
  ['dh', 'ध'],
  ['ph', 'फ'],
  ['bh', 'भ'],
  ['sh', 'श'],
  ['tr', 'त्र'],
  ['k', 'क'],
  ['g', 'ग'],
  ['c', 'च'],
  ['j', 'ज'],
  ['z', 'झ'],
  ['t', 'त'],
  ['d', 'द'],
  ['n', 'न'],
  ['p', 'प'],
  ['f', 'फ'],
  ['b', 'ब'],
  ['m', 'म'],
  ['y', 'य'],
  ['r', 'र'],
  ['l', 'ल'],
  ['v', 'व'],
  ['w', 'व'],
  ['s', 'स'],
  ['h', 'ह'],
  ['q', 'क'],
  ['x', 'क्ष'],
];

const INDEPENDENT_VOWELS: Array<[string, string]> = [
  ['aa', 'आ'],
  ['ee', 'ई'],
  ['ii', 'ई'],
  ['oo', 'ऊ'],
  ['uu', 'ऊ'],
  ['ai', 'ऐ'],
  ['au', 'औ'],
  ['ou', 'औ'],
  ['ri', 'ऋ'],
  ['ru', 'ऋ'],
  ['a', 'अ'],
  ['i', 'इ'],
  ['u', 'उ'],
  ['e', 'ए'],
  ['o', 'ओ'],
];

const VOWEL_MATRAS: Array<[string, string]> = [
  ['aa', 'ा'],
  ['ee', 'ी'],
  ['ii', 'ी'],
  ['oo', 'ू'],
  ['uu', 'ू'],
  ['ai', 'ै'],
  ['au', 'ौ'],
  ['ou', 'ौ'],
  ['ri', 'ृ'],
  ['ru', 'ृ'],
  ['a', ''],
  ['i', 'ि'],
  ['u', 'ु'],
  ['e', 'े'],
  ['o', 'ो'],
];

const RETROFLEX_ALT: Record<string, string> = {
  त: 'ट',
  थ: 'ठ',
  द: 'ड',
  ध: 'ढ',
  न: 'ण',
  श: 'ष',
  ल: 'ळ',
};

const MARATHI_DIGITS: Record<string, string> = {
  '0': '०',
  '1': '१',
  '2': '२',
  '3': '३',
  '4': '४',
  '5': '५',
  '6': '६',
  '7': '७',
  '8': '८',
  '9': '९',
};

function matchTable(str: string, pos: number, table: Array<[string, string]>): [string, number] | null {
  for (const [key, val] of table) {
    if (str.startsWith(key, pos)) {
      return [val, key.length];
    }
  }
  return null;
}

/**
 * Phonetic transliteration of a single Roman word into Marathi Devanagari.
 */
export function transliterateWordOffline(rawWord: string): string[] {
  if (!rawWord) return [];
  const lower = rawWord.toLowerCase();

  // Pure numbers -> Marathi numerals + keep English option
  if (/^\d+$/.test(rawWord)) {
    const mrNum = rawWord.replace(/\d/g, (d) => MARATHI_DIGITS[d] || d);
    return mrNum === rawWord ? [rawWord] : [mrNum, rawWord];
  }

  // Exact dictionary match (strip trailing punctuation if any)
  const dictMatches = COMMON_MARATHI_WORDS[lower];

  const convertPhonetic = (word: string, useRetroflex = false, nasalMode: 'anusvara' | 'conjunct' = 'anusvara'): string => {
    let i = 0;
    let out = '';
    let prevWasConsonant = false;

    while (i < word.length) {
      const ch = word[i];

      // Digits inside word
      if (MARATHI_DIGITS[ch]) {
        if (prevWasConsonant) prevWasConsonant = false;
        out += MARATHI_DIGITS[ch];
        i++;
        continue;
      }

      // Case-sensitive capitals for retroflex / long vowels if user typed e.g. 'N', 'T', 'D', 'L', 'A'
      const origCh = rawWord[i];
      if (origCh === 'L') {
        if (prevWasConsonant) out += '्';
        out += 'ळ';
        prevWasConsonant = true;
        i++;
        continue;
      }
      if (origCh === 'N') {
        if (prevWasConsonant) out += '्';
        out += 'ण';
        prevWasConsonant = true;
        i++;
        continue;
      }

      // After consonant, check vowel matra
      if (prevWasConsonant) {
        // 'm' or 'n' before another consonant -> anusvara option
        if ((ch === 'n' || ch === 'm') && nasalMode === 'anusvara') {
          const nextIdx = i + 1;
          if (nextIdx < word.length && matchTable(word, nextIdx, CONSONANTS)) {
            out += 'ं';
            prevWasConsonant = false;
            i++;
            continue;
          }
        }

        const matra = matchTable(word, i, VOWEL_MATRAS);
        if (matra) {
          out += matra[0];
          i += matra[1];
          prevWasConsonant = false;
          continue;
        }
      }

      // Consonant match
      const cons = matchTable(word, i, CONSONANTS);
      if (cons) {
        if (prevWasConsonant) {
          out += '्';
        }
        let glyph = cons[0];
        if (useRetroflex && RETROFLEX_ALT[glyph]) {
          glyph = RETROFLEX_ALT[glyph];
        }
        out += glyph;
        prevWasConsonant = true;
        i += cons[1];
        continue;
      }

      // Independent vowel match
      const vowel = matchTable(word, i, INDEPENDENT_VOWELS);
      if (vowel) {
        out += vowel[0];
        prevWasConsonant = false;
        i += vowel[1];
        continue;
      }

      // Fallback punctuation or unknown char
      out += rawWord[i];
      prevWasConsonant = false;
      i++;
    }

    return out;
  };

  const candidates: string[] = [];
  if (dictMatches) {
    candidates.push(...dictMatches);
  }

  const primary = convertPhonetic(lower, false, 'anusvara');
  if (primary && !candidates.includes(primary)) {
    candidates.push(primary);
  }

  const conjunctVariant = convertPhonetic(lower, false, 'conjunct');
  if (conjunctVariant && !candidates.includes(conjunctVariant)) {
    candidates.push(conjunctVariant);
  }

  // If word contains t/d/n/sh/l, also offer retroflex variant if different
  if (/[tdnl]/.test(lower)) {
    const retro = convertPhonetic(lower, true, 'anusvara');
    if (retro && !candidates.includes(retro)) {
      candidates.push(retro);
    }
  }

  return candidates;
}

/**
 * Fetch Marathi transliteration suggestions from Google Input Tools when online,
 * combined seamlessly with offline Marathi phonetic candidates.
 */
const suggestionCache = new Map<string, string[]>();

export async function getMarathiSuggestions(
  word: string,
  signal?: AbortSignal
): Promise<string[]> {
  const trimmed = word.trim();
  if (!trimmed || !/^[a-zA-Z0-9]+$/.test(trimmed)) {
    return [];
  }

  const offline = transliterateWordOffline(trimmed);
  const lower = trimmed.toLowerCase();

  // If we have an exact biodata dictionary match, prioritize it right away
  if (COMMON_MARATHI_WORDS[lower]) {
    return offline;
  }

  const cached = suggestionCache.get(lower);
  if (cached) {
    return cached;
  }

  // Try Google Input Tools for rich compound Marathi words (with fast timeout)
  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
      trimmed
    )}&itc=mr-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;

    const res = await fetch(url, { signal });
    if (res.ok) {
      const json = await res.json();
      if (json?.[0] === 'SUCCESS' && Array.isArray(json?.[1]?.[0]?.[1])) {
        const remote: string[] = json[1][0][1];
        const merged = Array.from(new Set([...remote, ...offline])).slice(0, 5);
        suggestionCache.set(lower, merged);
        return merged;
      }
    }
  } catch {
    // Offline or aborted: silently fall back to built-in phonetic Marathi engine
  }

  return offline.slice(0, 5);
}

/**
 * Extract the Roman/ASCII token immediately before the cursor.
 */
export function getActiveRomanToken(
  text: string,
  cursorPos: number
): { token: string; start: number; end: number } | null {
  const before = text.slice(0, cursorPos);
  const match = before.match(/([a-zA-Z0-9]+)$/);
  if (!match) return null;
  const token = match[1];
  const start = cursorPos - token.length;
  return { token, start, end: cursorPos };
}
