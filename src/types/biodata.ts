export type TemplateId =
  | 'royal-paithani'
  | 'peshwai-saffron'
  | 'suvarna-moti'
  | 'modern-navy'
  | 'pushpa-bahar'
  | 'minimal-editorial'
  | 'maratha-shahi'
  | 'tulsi-vrindavan'
  | 'morpankhi-utsav'
  | 'chandani-pastel'
  | 'mandir-shilp'
  | 'midnight-gold'
  | 'mangalmurti-ganesh';

export type SacredIconType =
  | 'ganesh'
  | 'ganesh-calligraphy'
  | 'ganesh-leaf'
  | 'ganesh-mandala'
  | 'om'
  | 'kalash'
  | 'swastik'
  | 'none';

export type PhotoShape = 'arch' | 'rounded' | 'circle' | 'square';

export type FontStyle = 'serif' | 'sans' | 'tiro';

export type FontScale = 'compact' | 'normal' | 'large';

export type BiodataLanguage = 'mr' | 'en';

export interface CustomField {
  id: string;
  section: 'personal' | 'religious' | 'education' | 'family' | 'contact';
  label: string;
  value: string;
}

export interface BiodataInfo {
  // Header
  sacredText: string;
  sacredIcon: SacredIconType;
  sacredIconScale: number;
  titleText: string;
  photoDataUrl: string;
  showPhoto: boolean;
  photoZoom: number;
  photoOffsetX: number;
  photoOffsetY: number;
  photoRotate: 0 | 90 | 180 | 270;
  photoScale: number;

  // Personal Details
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

  // Religious & Kundali
  showReligiousSection: boolean;
  religionCaste: string;
  gotra: string;
  devak: string;
  rashi: string;
  nakshatra: string;
  gan: string;
  nadi: string;
  mangal: string;
  kuldaivat: string;

  // Education & Career
  education: string;
  occupation: string;
  companyName: string;
  income: string;
  workLocation: string;

  // Family Details
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  brothers: string;
  sisters: string;
  mamaName: string;
  nativePlace: string;

  // Contact & Expectations
  address: string;
  phone: string;
  email: string;
  expectations: string;

  // Custom fields
  customFields: CustomField[];
}

export interface DesignConfig {
  templateId: TemplateId;
  accentColor: string;
  fontStyle: FontStyle;
  fontScale: FontScale;
  photoShape: PhotoShape;
  hideEmptyFields: boolean;
  language: BiodataLanguage;
}

export interface TemplateMeta {
  id: TemplateId;
  nameMr: string;
  nameEn: string;
  taglineMr: string;
  defaultAccent: string;
  defaultFont: FontStyle;
  defaultPhotoShape: PhotoShape;
  previewBg: string;
  previewBorder: string;
}
