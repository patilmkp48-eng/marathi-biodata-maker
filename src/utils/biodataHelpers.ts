import { FIELD_LABELS } from '../data/presets';
import type { BiodataInfo, CustomField, DesignConfig } from '../types/biodata';

export interface DisplayRow {
  label: string;
  value: string;
}

export interface DisplaySection {
  key: 'personal' | 'religious' | 'education' | 'family' | 'contact' | 'expectations';
  title: string;
  rows: DisplayRow[];
}

function appendCustomRows(
  rows: DisplayRow[],
  customFields: CustomField[],
  section: CustomField['section'],
  hideEmpty: boolean
) {
  for (const cf of customFields) {
    if (cf.section !== section) continue;
    const label = cf.label.trim();
    const value = cf.value.trim();
    if (!label && !value) continue;
    if (hideEmpty && !value) continue;
    rows.push({ label: label || 'माहिती', value: value || '—' });
  }
}

function filterRows(raw: Array<{ label: string; value: string }>, hideEmpty: boolean): DisplayRow[] {
  return raw
    .filter((item) => !hideEmpty || item.value.trim().length > 0)
    .map((item) => ({
      label: item.label,
      value: item.value.trim() || '—',
    }));
}

export function buildBiodataSections(
  data: BiodataInfo,
  config: DesignConfig
): DisplaySection[] {
  const L = FIELD_LABELS[config.language];
  const hide = config.hideEmptyFields;

  const birthDateDisplay =
    data.birthDate.trim() && data.age.trim()
      ? `${data.birthDate.trim()} (${data.age.trim()})`
      : data.birthDate.trim() || data.age.trim();

  const personalRows = filterRows(
    [
      { label: L.fields.fullName, value: data.fullName },
      { label: L.fields.birthDate, value: birthDateDisplay },
      { label: L.fields.birthTime, value: data.birthTime },
      { label: L.fields.birthPlace, value: data.birthPlace },
      { label: L.fields.height, value: data.height },
      { label: L.fields.complexion, value: data.complexion },
      { label: L.fields.bloodGroup, value: data.bloodGroup },
      { label: L.fields.maritalStatus, value: data.maritalStatus },
      { label: L.fields.diet, value: data.diet },
    ],
    hide
  );
  appendCustomRows(personalRows, data.customFields, 'personal', hide);

  const religiousRows = data.showReligiousSection
    ? filterRows(
        [
          { label: L.fields.religionCaste, value: data.religionCaste },
          { label: L.fields.gotra, value: data.gotra },
          { label: L.fields.devak, value: data.devak },
          { label: L.fields.rashi, value: data.rashi },
          { label: L.fields.nakshatra, value: data.nakshatra },
          { label: L.fields.gan, value: data.gan },
          { label: L.fields.nadi, value: data.nadi },
          { label: L.fields.mangal, value: data.mangal },
          { label: L.fields.kuldaivat, value: data.kuldaivat },
        ],
        hide
      )
    : [];
  if (data.showReligiousSection) {
    appendCustomRows(religiousRows, data.customFields, 'religious', hide);
  }

  const educationRows = filterRows(
    [
      { label: L.fields.education, value: data.education },
      { label: L.fields.occupation, value: data.occupation },
      { label: L.fields.companyName, value: data.companyName },
      { label: L.fields.income, value: data.income },
      { label: L.fields.workLocation, value: data.workLocation },
    ],
    hide
  );
  appendCustomRows(educationRows, data.customFields, 'education', hide);

  const familyRows = filterRows(
    [
      { label: L.fields.fatherName, value: data.fatherName },
      { label: L.fields.fatherOccupation, value: data.fatherOccupation },
      { label: L.fields.motherName, value: data.motherName },
      { label: L.fields.motherOccupation, value: data.motherOccupation },
      { label: L.fields.brothers, value: data.brothers },
      { label: L.fields.sisters, value: data.sisters },
      { label: L.fields.mamaName, value: data.mamaName },
      { label: L.fields.nativePlace, value: data.nativePlace },
    ],
    hide
  );
  appendCustomRows(familyRows, data.customFields, 'family', hide);

  const contactRows = filterRows(
    [
      { label: L.fields.address, value: data.address },
      { label: L.fields.phone, value: data.phone },
      { label: L.fields.email, value: data.email },
    ],
    hide
  );
  appendCustomRows(contactRows, data.customFields, 'contact', hide);

  const expectationRows = filterRows(
    [{ label: L.fields.expectations, value: data.expectations }],
    hide
  );

  const sections: DisplaySection[] = [];
  if (personalRows.length > 0) {
    sections.push({ key: 'personal', title: L.sections.personal, rows: personalRows });
  }
  if (religiousRows.length > 0) {
    sections.push({ key: 'religious', title: L.sections.religious, rows: religiousRows });
  }
  if (educationRows.length > 0) {
    sections.push({ key: 'education', title: L.sections.education, rows: educationRows });
  }
  if (familyRows.length > 0) {
    sections.push({ key: 'family', title: L.sections.family, rows: familyRows });
  }
  if (contactRows.length > 0) {
    sections.push({ key: 'contact', title: L.sections.contact, rows: contactRows });
  }
  if (expectationRows.length > 0) {
    sections.push({ key: 'expectations', title: L.sections.expectations, rows: expectationRows });
  }

  return sections;
}

export function getFontClass(fontStyle: DesignConfig['fontStyle']): string {
  switch (fontStyle) {
    case 'serif':
      return 'font-devanagari-serif';
    case 'tiro':
      return 'font-devanagari-tiro';
    case 'sans':
    default:
      return 'font-devanagari-sans';
  }
}

export function getScaleFactors(fontScale: DesignConfig['fontScale']) {
  if (fontScale === 'compact') {
    return {
      text: '11.5px',
      heading: '13.5px',
      name: '21px',
      rowGap: '3px',
      sectionGap: '10px',
    };
  }
  if (fontScale === 'large') {
    return {
      text: '13.5px',
      heading: '15.5px',
      name: '25px',
      rowGap: '5px',
      sectionGap: '15px',
    };
  }
  return {
    text: '12.5px',
    heading: '14.5px',
    name: '23px',
    rowGap: '4px',
    sectionGap: '12px',
  };
}

export function getPhotoShapeClass(shape: DesignConfig['photoShape']): string {
  switch (shape) {
    case 'circle':
      return 'rounded-full';
    case 'arch':
      return 'rounded-t-full rounded-b-lg';
    case 'square':
      return 'rounded-none';
    case 'rounded':
    default:
      return 'rounded-2xl';
  }
}
