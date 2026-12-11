import type { BiodataInfo, BiodataLanguage, DesignConfig, TemplateMeta } from '../types/biodata';

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'royal-paithani',
    nameMr: 'शाही पैठणी',
    nameEn: 'Royal Paithani',
    taglineMr: 'पारंपारिक मरून आणि सोनेरी नक्षीकाम',
    defaultAccent: '#7f1d1d',
    defaultFont: 'serif',
    defaultPhotoShape: 'arch',
    previewBg: 'linear-gradient(135deg, #fff8f0 0%, #fef2e4 100%)',
    previewBorder: '#b45309',
  },
  {
    id: 'peshwai-saffron',
    nameMr: 'पेशवाई केशरी',
    nameEn: 'Peshwai Saffron',
    taglineMr: 'मंगलमय केशरी व पारंपारिक मंडला बॉर्डर',
    defaultAccent: '#c2410c',
    defaultFont: 'tiro',
    defaultPhotoShape: 'rounded',
    previewBg: 'linear-gradient(135deg, #fffaf3 0%, #ffedd5 100%)',
    previewBorder: '#ea580c',
  },
  {
    id: 'suvarna-moti',
    nameMr: 'सुवर्ण मोती',
    nameEn: 'Classic Gold',
    taglineMr: 'अभिजात सुवर्ण दुहेरी बॉर्डर व मोती पार्श्वभूमी',
    defaultAccent: '#92400e',
    defaultFont: 'serif',
    defaultPhotoShape: 'circle',
    previewBg: 'linear-gradient(135deg, #fffdf7 0%, #fef9e7 100%)',
    previewBorder: '#d97706',
  },
  {
    id: 'modern-navy',
    nameMr: 'आधुनिक नील',
    nameEn: 'Modern Navy',
    taglineMr: 'दोन कॉलम कॉर्पोरेट-पारंपारिक डिझाईन',
    defaultAccent: '#1e3a5f',
    defaultFont: 'sans',
    defaultPhotoShape: 'circle',
    previewBg: 'linear-gradient(90deg, #1e3a5f 32%, #ffffff 32%)',
    previewBorder: '#1e3a5f',
  },
  {
    id: 'pushpa-bahar',
    nameMr: 'पुष्प बहार',
    nameEn: 'Floral Rose',
    taglineMr: 'नाजूक फुलांची नक्षी व सुबक मांडणी',
    defaultAccent: '#9d174d',
    defaultFont: 'sans',
    defaultPhotoShape: 'rounded',
    previewBg: 'linear-gradient(135deg, #fff5f7 0%, #fce7f3 100%)',
    previewBorder: '#db2777',
  },
  {
    id: 'minimal-editorial',
    nameMr: 'साधे व सुंदर',
    nameEn: 'Minimal Clean',
    taglineMr: 'सुटसुटीत, स्वच्छ आणि आधुनिक मांडणी',
    defaultAccent: '#0f766e',
    defaultFont: 'sans',
    defaultPhotoShape: 'square',
    previewBg: 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)',
    previewBorder: '#0f766e',
  },
  {
    id: 'maratha-shahi',
    nameMr: 'मराठा शाही',
    nameEn: 'Maratha Heritage',
    taglineMr: 'राजेशाही कमान, स्तंभ व ताम्र-सुवर्ण नक्षी',
    defaultAccent: '#881337',
    defaultFont: 'serif',
    defaultPhotoShape: 'arch',
    previewBg: 'linear-gradient(135deg, #fdf6ea 0%, #fde68a 100%)',
    previewBorder: '#881337',
  },
  {
    id: 'tulsi-vrindavan',
    nameMr: 'मंगल पाचू',
    nameEn: 'Emerald Lotus',
    taglineMr: 'शुभ हिरवा पाचू रंग आणि कमळ नक्षीकाम',
    defaultAccent: '#065f46',
    defaultFont: 'tiro',
    defaultPhotoShape: 'rounded',
    previewBg: 'linear-gradient(135deg, #f2fbf7 0%, #d1fae5 100%)',
    previewBorder: '#065f46',
  },
  {
    id: 'morpankhi-utsav',
    nameMr: 'मोरपंखी उत्सव',
    nameEn: 'Peacock Paithani',
    taglineMr: 'मोरपंखी निळा-जांभळा रंग व फ्लोटिंग फोटो',
    defaultAccent: '#115e59',
    defaultFont: 'sans',
    defaultPhotoShape: 'circle',
    previewBg: 'linear-gradient(135deg, #115e59 28%, #f0fdfa 28%)',
    previewBorder: '#581c87',
  },
  {
    id: 'chandani-pastel',
    nameMr: 'चांदणी पेस्टल',
    nameEn: 'Pastel Cards',
    taglineMr: 'मऊ लव्हेंडर पेस्टल व सुबक कार्ड मांडणी',
    defaultAccent: '#6b21a8',
    defaultFont: 'sans',
    defaultPhotoShape: 'rounded',
    previewBg: 'linear-gradient(135deg, #faf5ff 0%, #ede9fe 100%)',
    previewBorder: '#7e22ce',
  },
  {
    id: 'mandir-shilp',
    nameMr: 'तोरण मंगल',
    nameEn: 'Festive Toran',
    taglineMr: 'आंब्याचे तोरण व कुंकू-चंदन पारंपारिक शैली',
    defaultAccent: '#b91c1c',
    defaultFont: 'tiro',
    defaultPhotoShape: 'arch',
    previewBg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
    previewBorder: '#b91c1c',
  },
  {
    id: 'midnight-gold',
    nameMr: 'सुवर्ण शिखर',
    nameEn: 'Obsidian Gold',
    taglineMr: 'गडद हेडर, सोनेरी अक्षरे व प्रीमियम लेआउट',
    defaultAccent: '#1c1917',
    defaultFont: 'sans',
    defaultPhotoShape: 'square',
    previewBg: 'linear-gradient(180deg, #1c1917 30%, #ffffff 30%)',
    previewBorder: '#d97706',
  },
  {
    id: 'mangalmurti-ganesh',
    nameMr: 'मंगलमूर्ती गणेश',
    nameEn: 'Mangalmurti Ganesh',
    taglineMr: 'भव्य श्री गणेश पदक, वॉटरमार्क व शुभ कुंकू बॉर्डर',
    defaultAccent: '#991b1b',
    defaultFont: 'tiro',
    defaultPhotoShape: 'arch',
    previewBg: 'radial-gradient(circle at 50% 25%, #fde68a 0%, #fffaf0 65%)',
    previewBorder: '#991b1b',
  },
];

export const ACCENT_COLORS = [
  { name: 'शाही मरून', value: '#7f1d1d' },
  { name: 'ताम्र लाल', value: '#881337' },
  { name: 'मंगल केशरी', value: '#c2410c' },
  { name: 'सुवर्ण तपकिरी', value: '#92400e' },
  { name: 'मंगल हिरवा', value: '#065f46' },
  { name: 'मोरपंखी', value: '#115e59' },
  { name: 'गुलाबी राणी', value: '#9d174d' },
  { name: 'राजेशाही निळा', value: '#1e3a5f' },
  { name: 'पैठणी जांभळा', value: '#6b21a8' },
  { name: 'गडद चारकोल', value: '#1c1917' },
];

export const SACRED_TEXT_PRESETS = [
  '|| श्री गणेशाय नमः ||',
  '|| श्री स्वामी समर्थ ||',
  '|| श्री कुलस्वामिनी प्रसन्न ||',
  '|| श्री तुळजाभवानी प्रसन्न ||',
  '|| शुभमंगल ||',
  '|| श्री विठ्ठल प्रसन्न ||',
  '|| ॐ नमः शिवाय ||',
];

export const TITLE_PRESETS = [
  'परिचय पत्र',
  'विवाह बायोडाटा',
  'वैयक्तिक परिचय',
  'Marriage Biodata',
];

export const RASHI_OPTIONS = [
  'मेष (Mesh)',
  'वृषभ (Vrishabh)',
  'मिथुन (Mithun)',
  'कर्क (Kark)',
  'सिंह (Sinh)',
  'कन्या (Kanya)',
  'तूळ (Tula)',
  'वृश्चिक (Vrishchik)',
  'धनु (Dhanu)',
  'मकर (Makar)',
  'कुंभ (Kumbh)',
  'मीन (Meen)',
];

export const NAKSHATRA_OPTIONS = [
  'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशीर्ष', 'आर्द्रा',
  'पुनर्वसू', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी',
  'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
  'मूळ', 'पूर्वाषाढा', 'उत्तराषाढा', 'श्रवण', 'धनिष्ठा', 'शततारका',
  'पूर्वा भाद्रपदा', 'उत्तरा भाद्रपदा', 'रेवती',
];

export const HEIGHT_OPTIONS = [
  '४ फूट १० इंच',
  '४ फूट ११ इंच',
  '५ फूट ० इंच',
  '५ फूट १ इंच',
  '५ फूट २ इंच',
  '५ फूट ३ इंच',
  '५ फूट ४ इंच',
  '५ फूट ५ इंच',
  '५ फूट ६ इंच',
  '५ फूट ७ इंच',
  '५ फूट ८ इंच',
  '५ फूट ९ इंच',
  '५ फूट १० इंच',
  '५ फूट ११ इंच',
  '६ फूट ० इंच',
  '६ फूट १ इंच',
  '६ फूट २ इंच',
];

export const COMPLEXION_OPTIONS = ['गोरा', 'निमगोरा', 'गहूवर्ण', 'सावळा'];
export const BLOOD_GROUP_OPTIONS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
export const MARITAL_STATUS_OPTIONS = ['अविवाहित', 'घटस्फोटित', 'विधुर', 'विधवा'];
export const GAN_OPTIONS = ['देव गण', 'मनुष्य गण', 'राक्षस गण'];
export const NADI_OPTIONS = ['आद्य नाडी', 'मध्य नाडी', 'अंत्य नाडी'];
export const MANGAL_OPTIONS = ['नाही', 'आहे', 'सौम्य', 'अंशिक'];

export const FIELD_LABELS: Record<
  BiodataLanguage,
  {
    sections: {
      personal: string;
      religious: string;
      education: string;
      family: string;
      contact: string;
      expectations: string;
    };
    fields: {
      fullName: string;
      birthDate: string;
      age: string;
      birthTime: string;
      birthPlace: string;
      height: string;
      complexion: string;
      bloodGroup: string;
      maritalStatus: string;
      diet: string;
      religionCaste: string;
      gotra: string;
      devak: string;
      rashi: string;
      nakshatra: string;
      gan: string;
      nadi: string;
      mangal: string;
      kuldaivat: string;
      education: string;
      occupation: string;
      companyName: string;
      income: string;
      workLocation: string;
      fatherName: string;
      fatherOccupation: string;
      motherName: string;
      motherOccupation: string;
      brothers: string;
      sisters: string;
      mamaName: string;
      nativePlace: string;
      address: string;
      phone: string;
      email: string;
      expectations: string;
    };
  }
> = {
  mr: {
    sections: {
      personal: 'वैयक्तिक माहिती',
      religious: 'धार्मिक व कुंडली माहिती',
      education: 'शिक्षण व नोकरी / व्यवसाय',
      family: 'कौटुंबिक माहिती',
      contact: 'संपर्क माहिती',
      expectations: 'जोडीदाराबद्दल अपेक्षा',
    },
    fields: {
      fullName: 'पूर्ण नाव',
      birthDate: 'जन्म तारीख',
      age: 'वय',
      birthTime: 'जन्म वेळ',
      birthPlace: 'जन्म ठिकाण',
      height: 'उंची',
      complexion: 'वर्ण / रंग',
      bloodGroup: 'रक्तगट',
      maritalStatus: 'वैवाहिक स्थिती',
      diet: 'आहार',
      religionCaste: 'धर्म / जात',
      gotra: 'गोत्र',
      devak: 'देवक',
      rashi: 'रास',
      nakshatra: 'नक्षत्र',
      gan: 'गण',
      nadi: 'नाडी',
      mangal: 'मंगळ',
      kuldaivat: 'कुलदैवत',
      education: 'शिक्षण',
      occupation: 'नोकरी / व्यवसाय',
      companyName: 'कंपनी / संस्था',
      income: 'वार्षिक उत्पन्न',
      workLocation: 'नोकरीचे ठिकाण',
      fatherName: 'वडिलांचे नाव',
      fatherOccupation: 'वडिलांचा व्यवसाय',
      motherName: 'आईचे नाव',
      motherOccupation: 'आईचा व्यवसाय',
      brothers: 'भाऊ',
      sisters: 'बहीण',
      mamaName: 'मामाचे नाव / आजोळ',
      nativePlace: 'मूळ गाव',
      address: 'संपूर्ण पत्ता',
      phone: 'मोबाईल नंबर',
      email: 'ईमेल',
      expectations: 'अपेक्षा',
    },
  },
  en: {
    sections: {
      personal: 'Personal Details',
      religious: 'Religious & Horoscope',
      education: 'Education & Career',
      family: 'Family Details',
      contact: 'Contact Details',
      expectations: 'Partner Expectations',
    },
    fields: {
      fullName: 'Full Name',
      birthDate: 'Date of Birth',
      age: 'Age',
      birthTime: 'Birth Time',
      birthPlace: 'Birth Place',
      height: 'Height',
      complexion: 'Complexion',
      bloodGroup: 'Blood Group',
      maritalStatus: 'Marital Status',
      diet: 'Diet',
      religionCaste: 'Religion / Caste',
      gotra: 'Gotra',
      devak: 'Devak',
      rashi: 'Rashi',
      nakshatra: 'Nakshatra',
      gan: 'Gan',
      nadi: 'Nadi',
      mangal: 'Mangal',
      kuldaivat: 'Kuldaivat',
      education: 'Education',
      occupation: 'Occupation',
      companyName: 'Company / Org',
      income: 'Annual Income',
      workLocation: 'Work Location',
      fatherName: "Father's Name",
      fatherOccupation: "Father's Occupation",
      motherName: "Mother's Name",
      motherOccupation: "Mother's Occupation",
      brothers: 'Brothers',
      sisters: 'Sisters',
      mamaName: 'Maternal Uncle (Mama)',
      nativePlace: 'Native Place',
      address: 'Address',
      phone: 'Mobile Number',
      email: 'Email',
      expectations: 'Expectations',
    },
  },
};

export const SAMPLE_BRIDE_BIODATA: BiodataInfo = {
  sacredText: '|| श्री गणेशाय नमः ||',
  sacredIcon: 'ganesh',
  sacredIconScale: 1,
  titleText: 'परिचय पत्र',
  photoDataUrl: '',
  showPhoto: true,
  photoZoom: 1,
  photoOffsetX: 0,
  photoOffsetY: 0,
  photoRotate: 0,
  photoScale: 1,

  fullName: 'कु. पूर्वा राजेश देशमुख',
  birthDate: '१४ ऑगस्ट १९९९',
  age: '२७ वर्षे',
  birthTime: 'सकाळी ०८ वाजून २५ मिनिटे',
  birthPlace: 'पुणे, महाराष्ट्र',
  height: '५ फूट ४ इंच',
  complexion: 'गोरा',
  bloodGroup: 'B+',
  maritalStatus: 'अविवाहित',
  diet: 'शाकाहारी',

  showReligiousSection: true,
  religionCaste: 'हिंदू - ९६ कुळी मराठा',
  gotra: 'कश्यप',
  devak: 'पंचपल्लव',
  rashi: 'कन्या (Kanya)',
  nakshatra: 'हस्त',
  gan: 'देव गण',
  nadi: 'आद्य नाडी',
  mangal: 'नाही',
  kuldaivat: 'श्री तुळजाभवानी माता, तुळजापूर',

  education: 'बी.ई. (कॉम्प्युटर सायन्स), पुणे विद्यापीठ',
  occupation: 'सॉफ्टवेअर इंजिनिअर (Senior Software Engineer)',
  companyName: 'टेक महिंद्रा, हिंजवडी फेज-२',
  income: '१४ लाख प्रति वर्ष',
  workLocation: 'पुणे',

  fatherName: 'श्री. राजेश वसंतराव देशमुख',
  fatherOccupation: 'शासकीय अधिकारी (सार्वजनिक बांधकाम विभाग)',
  motherName: 'सौ. सुनिता राजेश देशमुख',
  motherOccupation: 'शिक्षिका (माध्यमिक विद्यालय, पुणे)',
  brothers: '१ भाऊ (अविवाहित - एम.बी.ए. शिक्षण घेत आहे)',
  sisters: '१ बहीण (विवाहित - मुंबई येथे स्थायिक)',
  mamaName: 'श्री. प्रकाशराव पाटील (रा. कोल्हापूर)',
  nativePlace: 'कराड, जि. सातारा',

  address: 'फ्लॅट नं. ४०२, शिवशक्ती अपार्टमेंट, कोथरूड, पुणे - ४११०३८',
  phone: '+९१ ९८२३० १२३४५ / +९१ ९४२२० ६७८९०',
  email: '',
  expectations: 'उच्चशिक्षित, समजूतदार, निर्व्यसनी व सुसंस्कृत कुटुंबातील सुयोग्य वर.',

  customFields: [],
};

export const SAMPLE_GROOM_BIODATA: BiodataInfo = {
  sacredText: '|| श्री स्वामी समर्थ ||',
  sacredIcon: 'ganesh',
  sacredIconScale: 1,
  titleText: 'विवाह बायोडाटा',
  photoDataUrl: '',
  showPhoto: true,
  photoZoom: 1,
  photoOffsetX: 0,
  photoOffsetY: 0,
  photoRotate: 0,
  photoScale: 1,

  fullName: 'चि. अथर्व संदीप पाटील',
  birthDate: '२२ नोव्हेंबर १९९७',
  age: '२९ वर्षे',
  birthTime: 'संध्याकाळी ०६ वाजून १० मिनिटे',
  birthPlace: 'नाशिक, महाराष्ट्र',
  height: '५ फूट १० इंच',
  complexion: 'निमगोरा',
  bloodGroup: 'O+',
  maritalStatus: 'अविवाहित',
  diet: 'शाकाहारी व मांसाहारी',

  showReligiousSection: true,
  religionCaste: 'हिंदू - मराठा',
  gotra: 'भारद्वाज',
  devak: 'सूर्यफूल',
  rashi: 'सिंह (Sinh)',
  nakshatra: 'पूर्वा फाल्गुनी',
  gan: 'मनुष्य गण',
  nadi: 'मध्य नाडी',
  mangal: 'नाही',
  kuldaivat: 'श्री खंडोबा, जेजुरी',

  education: 'बी.टेक. (मेकॅनिकल), सीओईपी पुणे व एम.बी.ए. (फायनान्स)',
  occupation: 'प्रॉडक्ट मॅनेजर (Product Manager)',
  companyName: 'टाटा मोटर्स लि.',
  income: '२२ लाख प्रति वर्ष',
  workLocation: 'पुणे / पिंपरी-चिंचवड',

  fatherName: 'श्री. संदीप प्रभाकर पाटील',
  fatherOccupation: 'शेती व स्वतःचा कृषी उद्योग व्यवसाय',
  motherName: 'सौ. वैशाली संदीप पाटील',
  motherOccupation: 'गृहिणी',
  brothers: 'नाही',
  sisters: '१ बहीण (विवाहित - नाशिक येथे डॉक्टर)',
  mamaName: 'श्री. दिलीपराव जाधव (रा. निफाड, नाशिक)',
  nativePlace: 'दिंडोरी, जि. नाशिक',

  address: '“मातोश्री” बंगला, गंगापूर रोड, नाशिक - ४२२००५',
  phone: '+९१ ९७६५४ ३२१०० / +९१ ९८२२१ ४५६७८',
  email: '',
  expectations: 'सुशिक्षित, मनमिळावू, कुटुंबवत्सल आणि नोकरी/करिअरला प्राधान्य देणारी सुयोग्य वधू.',

  customFields: [],
};

export const EMPTY_BIODATA: BiodataInfo = {
  sacredText: '|| श्री गणेशाय नमः ||',
  sacredIcon: 'ganesh',
  sacredIconScale: 1,
  titleText: 'परिचय पत्र',
  photoDataUrl: '',
  showPhoto: true,
  photoZoom: 1,
  photoOffsetX: 0,
  photoOffsetY: 0,
  photoRotate: 0,
  photoScale: 1,

  fullName: '',
  birthDate: '',
  age: '',
  birthTime: '',
  birthPlace: '',
  height: '',
  complexion: '',
  bloodGroup: '',
  maritalStatus: 'अविवाहित',
  diet: '',

  showReligiousSection: true,
  religionCaste: '',
  gotra: '',
  devak: '',
  rashi: '',
  nakshatra: '',
  gan: '',
  nadi: '',
  mangal: 'नाही',
  kuldaivat: '',

  education: '',
  occupation: '',
  companyName: '',
  income: '',
  workLocation: '',

  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  brothers: '',
  sisters: '',
  mamaName: '',
  nativePlace: '',

  address: '',
  phone: '',
  email: '',
  expectations: '',

  customFields: [],
};

export const DEFAULT_DESIGN_CONFIG: DesignConfig = {
  templateId: 'royal-paithani',
  accentColor: '#7f1d1d',
  fontStyle: 'serif',
  fontScale: 'normal',
  photoShape: 'arch',
  hideEmptyFields: true,
  language: 'mr',
};
