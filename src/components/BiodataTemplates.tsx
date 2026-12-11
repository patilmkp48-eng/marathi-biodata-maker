import React from 'react';
import {
  buildBiodataSections,
  getFontClass,
  getPhotoShapeClass,
  getScaleFactors,
  type DisplaySection,
} from '../utils/biodataHelpers';
import type { BiodataInfo, DesignConfig, SacredIconType } from '../types/biodata';
import {
  CornerFlourish,
  FloralCorner,
  LotusCorner,
  MarathaArchHeader,
  OrnamentalDivider,
  PeacockCorner,
  SacredIcon,
  ToranGarland,
} from './SacredIcons';

interface BiodataCanvasProps {
  data: BiodataInfo;
  config: DesignConfig;
}

function parsePxSize(sizeClass: string): { width: number; height: number } {
  const wMatch = sizeClass.match(/w-\[(\d+)px\]/);
  const hMatch = sizeClass.match(/h-\[(\d+)px\]/);
  return {
    width: wMatch ? Number(wMatch[1]) : 122,
    height: hMatch ? Number(hMatch[1]) : 148,
  };
}

const ScaledSacredIcon: React.FC<{
  data: BiodataInfo;
  color: string;
  baseSize: number;
  overrideType?: SacredIconType;
}> = ({ data, color, baseSize, overrideType }) => {
  const scale = data.sacredIconScale ?? 1;
  return (
    <SacredIcon
      type={overrideType ?? data.sacredIcon}
      color={color}
      size={Math.round(baseSize * scale)}
    />
  );
};

const PhotoBox: React.FC<{
  data: BiodataInfo;
  config: DesignConfig;
  borderColor: string;
  sizeClass?: string;
  darkBg?: boolean;
}> = ({ data, config, borderColor, sizeClass = 'w-[122px] h-[148px]', darkBg = false }) => {
  if (!data.showPhoto) return null;
  const shapeClass = getPhotoShapeClass(config.photoShape);
  const { width, height } = parsePxSize(sizeClass);
  const boxScale = data.photoScale ?? 1;
  const zoom = data.photoZoom ?? 1;
  const offX = data.photoOffsetX ?? 0;
  const offY = data.photoOffsetY ?? 0;
  const rot = data.photoRotate ?? 0;

  return (
    <div
      className={`${shapeClass} overflow-hidden shrink-0 flex items-center justify-center relative`}
      style={{
        width: `${Math.round(width * boxScale)}px`,
        height: `${Math.round(height * boxScale)}px`,
        border: `3px solid ${borderColor}`,
        backgroundColor: darkBg ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.03)',
        boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
      }}
    >
      {data.photoDataUrl ? (
        <img
          src={data.photoDataUrl}
          alt={data.fullName || 'Profile'}
          className="w-full h-full object-cover object-center"
          style={{
            transform: `translate(${offX}%, ${offY}%) scale(${zoom}) rotate(${rot}deg)`,
            transformOrigin: 'center center',
          }}
        />
      ) : (
        <div
          className={`flex flex-col items-center justify-center text-center px-2 ${
            darkBg ? 'text-white/70' : 'text-stone-400'
          }`}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span className="text-[10px] mt-1 leading-tight">
            {config.language === 'mr' ? 'फोटो येथे दिसेल' : 'Photo Here'}
          </span>
        </div>
      )}
    </div>
  );
};

const KeyValueRows: React.FC<{
  rows: DisplaySection['rows'];
  textSize: string;
  rowGap: string;
  labelColor?: string;
  valueColor?: string;
  labelWidth?: string;
  dividerColor?: string;
}> = ({
  rows,
  textSize,
  rowGap,
  labelColor = '#44403c',
  valueColor = '#1c1917',
  labelWidth = '165px',
  dividerColor,
}) => (
  <div className="flex flex-col" style={{ gap: rowGap }}>
    {rows.map((row, idx) => (
      <div
        key={`${row.label}-${idx}`}
        className="flex items-baseline leading-snug"
        style={{
          fontSize: textSize,
          borderBottom: dividerColor ? `1px dashed ${dividerColor}` : undefined,
          paddingBottom: dividerColor ? '3px' : undefined,
        }}
      >
        <span
          className="font-semibold shrink-0 pr-2"
          style={{ width: labelWidth, color: labelColor }}
        >
          {row.label}
        </span>
        <span className="pr-2.5 font-semibold" style={{ color: labelColor }}>
          :
        </span>
        <span className="flex-1 break-words" style={{ color: valueColor }}>
          {row.value}
        </span>
      </div>
    ))}
  </div>
);

/* ============================================================================
   1. ROYAL PAITHANI (शाही पैठणी)
   ============================================================================ */
const RoyalPaithaniTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#7f1d1d';
  const gold = '#b45309';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');
  const compactRowGap = config.fontScale === 'large' ? '4px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '11px' : '8.5px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{
        backgroundColor: '#fffaf2',
        padding: '22px 34px 26px 34px',
      }}
    >
      {/* Double Royal Frame */}
      <div
        className="pointer-events-none absolute inset-3"
        style={{ border: `2.5px solid ${accent}` }}
      />
      <div
        className="pointer-events-none absolute inset-[18px]"
        style={{ border: `1px solid ${gold}`, opacity: 0.7 }}
      />

      <CornerFlourish color={accent} position="tl" size={70} />
      <CornerFlourish color={accent} position="tr" size={70} />
      <CornerFlourish color={accent} position="bl" size={70} />
      <CornerFlourish color={accent} position="br" size={70} />

      {/* Top Sacred Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1">
        <div className="flex justify-center mb-0.5">
          <ScaledSacredIcon data={data} color={accent} baseSize={36} />
        </div>
        {data.sacredText && (
          <p
            className="font-semibold tracking-wide"
            style={{ color: accent, fontSize: '12.5px' }}
          >
            {data.sacredText}
          </p>
        )}
        {data.titleText && (
          <h1
            className="font-bold tracking-wider"
            style={{ color: gold, fontSize: '18.5px' }}
          >
            {data.titleText}
          </h1>
        )}
        <OrnamentalDivider color={gold} width={240} />
      </div>

      {/* Main Body */}
      <div
        className="relative z-10 flex-1 flex flex-col px-4 pt-1"
        style={{ gap: compactSecGap }}
      >
        {/* Top block: Personal + Photo */}
        {personalSection && (
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="px-3 py-0.5 rounded-sm font-bold text-white tracking-wide"
                style={{ backgroundColor: accent, fontSize: scale.heading }}
              >
                {personalSection.title}
              </span>
              <div className="flex-1 h-[1.5px]" style={{ backgroundColor: `${gold}66` }} />
            </div>
            <div className="flex items-start justify-between gap-5">
              <div className="flex-1">
                <KeyValueRows
                  rows={personalSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth="148px"
                />
              </div>
              <PhotoBox
                data={data}
                config={config}
                borderColor={gold}
                sizeClass="w-[122px] h-[148px]"
              />
            </div>
          </div>
        )}

        {/* Remaining sections */}
        {otherSections.map((sec) => (
          <div key={sec.key}>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-3 py-0.5 rounded-sm font-bold text-white tracking-wide"
                style={{ backgroundColor: accent, fontSize: scale.heading }}
              >
                {sec.title}
              </span>
              <div className="flex-1 h-[1.5px]" style={{ backgroundColor: `${gold}66` }} />
            </div>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="166px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   2. PESHWAI SAFFRON (पेशवाई केशरी)
   ============================================================================ */
const PeshwaiSaffronTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#c2410c';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fffcf5', padding: '24px 32px' }}
    >
      {/* Subtle Mandala Watermark */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] opacity-[0.045]"
      >
        <circle cx="200" cy="200" r="180" stroke={accent} strokeWidth="2" fill="none" />
        <circle cx="200" cy="200" r="140" stroke={accent} strokeWidth="2" strokeDasharray="8 6" fill="none" />
        <circle cx="200" cy="200" r="95" stroke={accent} strokeWidth="2" fill="none" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <ellipse
            key={deg}
            cx="200"
            cy="200"
            rx="165"
            ry="45"
            stroke={accent}
            strokeWidth="1.5"
            fill="none"
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </svg>

      {/* Outer ornamental border */}
      <div
        className="pointer-events-none absolute inset-3 rounded-xl"
        style={{
          border: `3px solid ${accent}`,
          boxShadow: `inset 0 0 0 4px #fffcf5, inset 0 0 0 5.5px ${accent}88`,
        }}
      />

      {/* Top Ribbon Banner */}
      <div
        className="relative z-10 mx-2 mt-1 rounded-t-lg px-6 py-3 flex items-center justify-between text-white"
        style={{
          background: `linear-gradient(135deg, ${accent} 0%, ${accent}dd 100%)`,
        }}
      >
        <div className="flex items-center gap-3">
          <div className="bg-white/95 rounded-full p-1.5 shadow-sm">
            <ScaledSacredIcon data={data} color={accent} baseSize={34} />
          </div>
          <div>
            {data.sacredText && (
              <p className="text-xs font-medium text-amber-100 tracking-wide">
                {data.sacredText}
              </p>
            )}
            <h1 className="font-bold tracking-wide" style={{ fontSize: '20px' }}>
              {data.fullName || data.titleText || 'परिचय पत्र'}
            </h1>
          </div>
        </div>
        {data.titleText && data.fullName && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20 border border-white/30">
            {data.titleText}
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className="relative z-10 flex-1 flex flex-col px-5 pt-3.5 pb-2"
        style={{ gap: scale.sectionGap }}
      >
        {personalSection && (
          <div className="flex items-start justify-between gap-5">
            <div className="flex-1">
              <h2
                className="font-bold pb-1 mb-2 flex items-center gap-2"
                style={{
                  color: accent,
                  fontSize: scale.heading,
                  borderBottom: `2px solid ${accent}33`,
                }}
              >
                <span
                  className="inline-block w-2 h-2 rotate-45"
                  style={{ backgroundColor: accent }}
                />
                {personalSection.title}
              </h2>
              <KeyValueRows
                rows={personalSection.rows}
                textSize={scale.text}
                rowGap={scale.rowGap}
                labelColor="#7c2d12"
                labelWidth="148px"
              />
            </div>
            <PhotoBox
              data={data}
              config={config}
              borderColor={accent}
              sizeClass="w-[128px] h-[156px]"
            />
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <h2
              className="font-bold pb-1 mb-1.5 flex items-center gap-2"
              style={{
                color: accent,
                fontSize: scale.heading,
                borderBottom: `2px solid ${accent}33`,
              }}
            >
              <span
                className="inline-block w-2 h-2 rotate-45"
                style={{ backgroundColor: accent }}
              />
              {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={scale.rowGap}
              labelColor="#7c2d12"
              labelWidth="168px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   3. SUVARNA MOTI (सुवर्ण मोती - Classic Gold & Pearl)
   ============================================================================ */
const SuvarnaMotiTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#92400e';
  const gold = '#d97706';

  const personalSection = sections.find((s) => s.key === 'personal');
  const religiousSection = sections.find((s) => s.key === 'religious');
  const bottomSections = sections.filter(
    (s) => s.key !== 'personal' && s.key !== 'religious'
  );
  const hasTwoTopCols = Boolean(personalSection && religiousSection);
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '12px' : '10px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fffdf7', padding: '24px 36px 28px 36px' }}
    >
      {/* Classic Gold Borders */}
      <div
        className="pointer-events-none absolute inset-3.5"
        style={{ border: `2px solid ${gold}` }}
      />
      <div
        className="pointer-events-none absolute inset-5"
        style={{ border: `1px solid ${gold}88` }}
      />

      {/* Centered Header with Photo */}
      <div className="relative z-10 flex flex-col items-center text-center pt-0.5 pb-1.5">
        <ScaledSacredIcon data={data} color={gold} baseSize={32} />
        {data.sacredText && (
          <p className="text-xs font-semibold mt-0.5" style={{ color: accent }}>
            {data.sacredText}
          </p>
        )}
        <div className="flex items-center gap-4 mt-1.5">
          <PhotoBox
            data={data}
            config={config}
            borderColor={gold}
            sizeClass="w-[88px] h-[104px]"
          />
          <div className={data.showPhoto ? 'text-left' : 'text-center'}>
            {data.titleText && (
              <p
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: gold }}
              >
                {data.titleText}
              </p>
            )}
            <h1
              className="font-bold leading-tight mt-0.5"
              style={{ color: accent, fontSize: scale.name }}
            >
              {data.fullName || 'नाव येथे दिसेल'}
            </h1>
            {(data.education || data.occupation) && (
              <p className="text-xs text-stone-600 mt-0.5 max-w-[440px]">
                {[data.occupation, data.workLocation].filter(Boolean).join(' • ')}
              </p>
            )}
          </div>
        </div>
        <div className="mt-1.5 w-full">
          <OrnamentalDivider color={gold} width={280} />
        </div>
      </div>

      {/* Sections */}
      <div
        className="relative z-10 flex-1 flex flex-col px-3 pt-1"
        style={{ gap: compactSecGap }}
      >
        {/* Top 2-column grid for Personal + Religious */}
        {(personalSection || religiousSection) && (
          <div
            className={
              hasTwoTopCols ? 'grid grid-cols-2 gap-6 items-start' : 'flex flex-col'
            }
          >
            {personalSection && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2
                    className="font-bold tracking-wide"
                    style={{ color: accent, fontSize: scale.heading }}
                  >
                    ❖ {personalSection.title}
                  </h2>
                  <div className="flex-1 h-px" style={{ backgroundColor: `${gold}55` }} />
                </div>
                <KeyValueRows
                  rows={personalSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth={hasTwoTopCols ? '106px' : '164px'}
                  dividerColor="#f3e8d2"
                />
              </div>
            )}
            {religiousSection && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2
                    className="font-bold tracking-wide"
                    style={{ color: accent, fontSize: scale.heading }}
                  >
                    ❖ {religiousSection.title}
                  </h2>
                  <div className="flex-1 h-px" style={{ backgroundColor: `${gold}55` }} />
                </div>
                <KeyValueRows
                  rows={religiousSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth={hasTwoTopCols ? '102px' : '164px'}
                  dividerColor="#f3e8d2"
                />
              </div>
            )}
          </div>
        )}

        {/* Bottom full-width sections */}
        {bottomSections.map((sec) => (
          <div key={sec.key}>
            <div className="flex items-center gap-3 mb-1">
              <h2
                className="font-bold tracking-wide"
                style={{ color: accent, fontSize: scale.heading }}
              >
                ❖ {sec.title}
              </h2>
              <div className="flex-1 h-px" style={{ backgroundColor: `${gold}55` }} />
            </div>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="164px"
              dividerColor="#f3e8d2"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   4. MODERN NAVY (आधुनिक नील - Two-Column Sidebar)
   ============================================================================ */
const ModernNavyTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#1e3a5f';

  const contactSection = sections.find((s) => s.key === 'contact');
  const expectationsSection = sections.find((s) => s.key === 'expectations');
  const mainSections = sections.filter(
    (s) => s.key !== 'contact' && s.key !== 'expectations'
  );

  const quickTags = [
    data.age || data.birthDate,
    data.height,
    data.rashi,
    data.maritalStatus,
  ].filter((t) => t && t.trim().length > 0);

  return (
    <div className="relative w-full h-full flex overflow-hidden bg-white">
      {/* Left Sidebar */}
      <div
        className="w-[33%] h-full text-white flex flex-col justify-between p-6 shrink-0"
        style={{ backgroundColor: accent }}
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-2 opacity-90">
            <ScaledSacredIcon data={data} color="#fbbf24" baseSize={38} />
          </div>
          {data.sacredText && (
            <p className="text-[11px] font-medium text-amber-200 mb-3">
              {data.sacredText}
            </p>
          )}
          <PhotoBox
            data={data}
            config={config}
            borderColor="#fbbf24"
            sizeClass="w-[136px] h-[160px]"
            darkBg
          />
          <h1
            className="font-bold mt-4 leading-snug text-white"
            style={{ fontSize: '19px' }}
          >
            {data.fullName || 'पूर्ण नाव'}
          </h1>
          {data.occupation && (
            <p className="text-xs text-white/80 mt-1 leading-relaxed">
              {data.occupation}
            </p>
          )}

          {/* Quick highlights */}
          {quickTags.length > 0 && (
            <div className="w-full mt-4 pt-3 border-t border-white/20 flex flex-col gap-1.5 text-left">
              {quickTags.map((tag, i) => (
                <div
                  key={i}
                  className="text-[11.5px] bg-white/10 rounded px-2.5 py-1 text-white/95"
                >
                  • {tag}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contact & Expectations in sidebar */}
        <div className="flex flex-col gap-4 mt-4">
          {contactSection && (
            <div className="pt-3 border-t border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                {contactSection.title}
              </h3>
              <div className="flex flex-col gap-1.5 text-[11.5px] text-white/90 leading-snug">
                {contactSection.rows.map((r, i) => (
                  <div key={i}>
                    <span className="text-white/60 block text-[10px]">{r.label}</span>
                    <span className="break-words">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {expectationsSection && (
            <div className="pt-3 border-t border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                {expectationsSection.title}
              </h3>
              <p className="text-[11.5px] text-white/90 leading-relaxed">
                {expectationsSection.rows[0]?.value}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 h-full p-7 flex flex-col bg-white">
        <div
          className="flex items-center justify-between pb-2.5 mb-4"
          style={{ borderBottom: `2px solid ${accent}` }}
        >
          <span
            className="font-bold tracking-wider uppercase"
            style={{ color: accent, fontSize: '17px' }}
          >
            {data.titleText || 'परिचय पत्र'}
          </span>
          <span className="text-[11px] font-medium text-stone-400">
            {data.nativePlace || data.workLocation || ''}
          </span>
        </div>

        <div className="flex-1 flex flex-col" style={{ gap: scale.sectionGap }}>
          {mainSections.map((sec) => (
            <div key={sec.key}>
              <h2
                className="font-bold pb-1 mb-2 flex items-center gap-2"
                style={{
                  color: accent,
                  fontSize: scale.heading,
                  borderBottom: '1px solid #e7e5e4',
                }}
              >
                <span
                  className="w-1.5 h-4 rounded-full inline-block"
                  style={{ backgroundColor: accent }}
                />
                {sec.title}
              </h2>
              <KeyValueRows
                rows={sec.rows}
                textSize={scale.text}
                rowGap={scale.rowGap}
                labelColor="#57534e"
                labelWidth="148px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. PUSHPA BAHAR (पुष्प बहार - Floral Rose & Botanical)
   ============================================================================ */
const PushpaBaharTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#9d174d';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fff9fb', padding: '30px 36px' }}
    >
      {/* Soft rounded frame */}
      <div
        className="pointer-events-none absolute inset-4 rounded-3xl"
        style={{ border: `1.8px solid ${accent}55` }}
      />

      <FloralCorner color={accent} position="tl" size={96} />
      <FloralCorner color={accent} position="tr" size={96} />
      <FloralCorner color={accent} position="bl" size={96} />
      <FloralCorner color={accent} position="br" size={96} />

      {/* Header */}
      <div className="relative z-10 text-center pt-1 pb-2">
        <div className="flex justify-center mb-0.5">
          <ScaledSacredIcon data={data} color={accent} baseSize={36} />
        </div>
        {data.sacredText && (
          <p className="text-xs font-semibold" style={{ color: accent }}>
            {data.sacredText}
          </p>
        )}
        <h1 className="font-bold mt-0.5" style={{ color: accent, fontSize: '20px' }}>
          {data.titleText || 'परिचय पत्र'}
        </h1>
      </div>

      {/* Body */}
      <div
        className="relative z-10 flex-1 flex flex-col px-4 pt-2"
        style={{ gap: scale.sectionGap }}
      >
        {personalSection && (
          <div>
            <div className="mb-2">
              <span
                className="inline-block px-3.5 py-0.5 rounded-full font-bold"
                style={{
                  backgroundColor: `${accent}15`,
                  color: accent,
                  fontSize: scale.heading,
                  border: `1px solid ${accent}33`,
                }}
              >
                {personalSection.title}
              </span>
            </div>
            <div className="flex items-start justify-between gap-5">
              <div className="flex-1">
                <KeyValueRows
                  rows={personalSection.rows}
                  textSize={scale.text}
                  rowGap={scale.rowGap}
                  labelColor={accent}
                  labelWidth="148px"
                />
              </div>
              <PhotoBox
                data={data}
                config={config}
                borderColor={`${accent}aa`}
                sizeClass="w-[128px] h-[154px]"
              />
            </div>
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <div className="mb-1.5">
              <span
                className="inline-block px-3.5 py-0.5 rounded-full font-bold"
                style={{
                  backgroundColor: `${accent}15`,
                  color: accent,
                  fontSize: scale.heading,
                  border: `1px solid ${accent}33`,
                }}
              >
                {sec.title}
              </span>
            </div>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={scale.rowGap}
              labelColor={accent}
              labelWidth="168px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   6. MINIMAL EDITORIAL (साधे व सुंदर - Clean Contemporary)
   ============================================================================ */
const MinimalEditorialTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#0f766e';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col bg-white"
      style={{ padding: '0' }}
    >
      {/* Top accent strip */}
      <div className="h-3 w-full shrink-0" style={{ backgroundColor: accent }} />

      <div className="flex-1 flex flex-col px-10 py-7">
        {/* Clean Editorial Header */}
        <div
          className="flex items-center justify-between gap-6 pb-4 mb-4"
          style={{ borderBottom: `1.5px solid #e5e7eb` }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <ScaledSacredIcon data={data} color={accent} baseSize={26} />
              {data.sacredText && (
                <span className="text-xs font-medium" style={{ color: accent }}>
                  {data.sacredText}
                </span>
              )}
            </div>
            <h1
              className="font-bold tracking-tight text-stone-900"
              style={{ fontSize: scale.name }}
            >
              {data.fullName || data.titleText || 'परिचय पत्र'}
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-stone-500">
              {data.titleText && (
                <span
                  className="font-semibold px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${accent}14`, color: accent }}
                >
                  {data.titleText}
                </span>
              )}
              {data.occupation && <span>{data.occupation}</span>}
              {data.workLocation && <span>• {data.workLocation}</span>}
            </div>
          </div>

          <PhotoBox
            data={data}
            config={config}
            borderColor={accent}
            sizeClass="w-[106px] h-[126px]"
          />
        </div>

        {/* Sections */}
        <div className="flex-1 flex flex-col" style={{ gap: scale.sectionGap }}>
          {sections.map((sec) => (
            <div key={sec.key} className="flex gap-6 items-start">
              <div className="w-[155px] shrink-0 pt-0.5">
                <h2
                  className="font-bold tracking-wide"
                  style={{ color: accent, fontSize: scale.heading }}
                >
                  {sec.title}
                </h2>
                <div
                  className="w-8 h-0.5 mt-1 rounded-full"
                  style={{ backgroundColor: accent }}
                />
              </div>
              <div className="flex-1">
                <KeyValueRows
                  rows={sec.rows}
                  textSize={scale.text}
                  rowGap={scale.rowGap}
                  labelColor="#57534e"
                  labelWidth="140px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent bar */}
      <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: `${accent}cc` }} />
    </div>
  );
};

/* ============================================================================
   7. MARATHA SHAHI (मराठा शाही - Heritage Palace Arch)
   ============================================================================ */
const MarathaShahiTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#881337';
  const gold = '#b45309';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '11px' : '8.5px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fdf8ee', padding: '20px 36px 26px 36px' }}
    >
      {/* Side heritage pillar borders */}
      <div
        className="pointer-events-none absolute inset-y-4 left-4 w-2 rounded-full"
        style={{ background: `linear-gradient(180deg, ${accent}, ${gold}, ${accent})`, opacity: 0.8 }}
      />
      <div
        className="pointer-events-none absolute inset-y-4 right-4 w-2 rounded-full"
        style={{ background: `linear-gradient(180deg, ${accent}, ${gold}, ${accent})`, opacity: 0.8 }}
      />
      <div
        className="pointer-events-none absolute inset-x-6 bottom-4 h-[2px]"
        style={{ backgroundColor: gold }}
      />

      {/* Top Palace Arch */}
      <div className="relative z-10 px-2">
        <MarathaArchHeader color={accent} goldColor={gold} />
        <div className="text-center -mt-4 pb-1">
          <div className="flex justify-center">
            <ScaledSacredIcon data={data} color={accent} baseSize={34} />
          </div>
          {data.sacredText && (
            <p className="text-xs font-semibold" style={{ color: accent }}>
              {data.sacredText}
            </p>
          )}
          <div className="inline-block mt-1 px-6 py-0.5 rounded-full border" style={{ borderColor: gold, backgroundColor: '#fffbeb' }}>
            <h1 className="font-bold tracking-wider" style={{ color: accent, fontSize: '18px' }}>
              {data.titleText || 'परिचय पत्र'}
            </h1>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pt-1" style={{ gap: compactSecGap }}>
        {personalSection && (
          <div className="flex items-start justify-between gap-5">
            <div className="flex-1">
              <h2
                className="font-bold pb-0.5 mb-1.5"
                style={{ color: accent, fontSize: scale.heading, borderBottom: `1.5px solid ${gold}` }}
              >
                ♛ {personalSection.title}
              </h2>
              <KeyValueRows
                rows={personalSection.rows}
                textSize={scale.text}
                rowGap={compactRowGap}
                labelColor={accent}
                labelWidth="148px"
              />
            </div>
            <PhotoBox
              data={data}
              config={config}
              borderColor={gold}
              sizeClass="w-[122px] h-[148px]"
            />
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <h2
              className="font-bold pb-0.5 mb-1"
              style={{ color: accent, fontSize: scale.heading, borderBottom: `1.5px solid ${gold}88` }}
            >
              ♛ {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="164px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   8. TULSI VRINDAVAN / MANGAL PACHU (मंगल पाचू - Emerald Lotus)
   ============================================================================ */
const TulsiVrindavanTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#065f46';
  const gold = '#d97706';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '11px' : '9px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#f6fbf8', padding: '24px 36px 28px 36px' }}
    >
      <div
        className="pointer-events-none absolute inset-3 rounded-lg"
        style={{ border: `2px solid ${accent}` }}
      />
      <div
        className="pointer-events-none absolute inset-[17px] rounded-md"
        style={{ border: `1px solid ${gold}88` }}
      />

      <LotusCorner color={accent} goldColor={gold} position="tl" size={72} />
      <LotusCorner color={accent} goldColor={gold} position="tr" size={72} />
      <LotusCorner color={accent} goldColor={gold} position="bl" size={72} />
      <LotusCorner color={accent} goldColor={gold} position="br" size={72} />

      {/* Header */}
      <div className="relative z-10 text-center pb-1.5">
        <div className="flex justify-center">
          <ScaledSacredIcon data={data} color={accent} baseSize={34} />
        </div>
        {data.sacredText && (
          <p className="text-xs font-semibold mt-0.5" style={{ color: accent }}>
            {data.sacredText}
          </p>
        )}
        <h1 className="font-bold mt-0.5" style={{ color: gold, fontSize: '19px' }}>
          {data.titleText || 'परिचय पत्र'}
        </h1>
        <OrnamentalDivider color={accent} width={230} />
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col px-3 pt-1" style={{ gap: compactSecGap }}>
        {personalSection && (
          <div className="flex items-start justify-between gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="px-3 py-0.5 rounded-r-full font-bold text-white"
                  style={{ backgroundColor: accent, fontSize: scale.heading }}
                >
                  {personalSection.title}
                </span>
                <div className="flex-1 h-px" style={{ backgroundColor: `${gold}66` }} />
              </div>
              <KeyValueRows
                rows={personalSection.rows}
                textSize={scale.text}
                rowGap={compactRowGap}
                labelColor={accent}
                labelWidth="148px"
              />
            </div>
            <PhotoBox
              data={data}
              config={config}
              borderColor={accent}
              sizeClass="w-[122px] h-[148px]"
            />
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-3 py-0.5 rounded-r-full font-bold text-white"
                style={{ backgroundColor: accent, fontSize: scale.heading }}
              >
                {sec.title}
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: `${gold}66` }} />
            </div>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="164px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   9. MORPANKHI UTSAV (मोरपंखी उत्सव - Peacock Paithani)
   ============================================================================ */
const MorpankhiUtsavTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#115e59';
  const plum = '#6b21a8';

  const personalSection = sections.find((s) => s.key === 'personal');
  const religiousSection = sections.find((s) => s.key === 'religious');
  const bottomSections = sections.filter(
    (s) => s.key !== 'personal' && s.key !== 'religious'
  );
  const hasTwoTopCols = Boolean(personalSection && religiousSection);
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col bg-[#f8fbfb]">
      <PeacockCorner color={accent} secondaryColor={plum} position="bl" size={68} />
      <PeacockCorner color={accent} secondaryColor={plum} position="br" size={68} />

      {/* Top Gradient Banner */}
      <div
        className="relative px-9 pt-5 pb-6 text-white shrink-0"
        style={{
          background: `linear-gradient(125deg, ${accent} 0%, ${plum} 100%)`,
          borderBottomLeftRadius: '28px',
          borderBottomRightRadius: '28px',
        }}
      >
        <div className="flex items-center justify-between gap-5">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <ScaledSacredIcon data={data} color="#fcd34d" baseSize={28} />
              {data.sacredText && (
                <span className="text-xs font-medium text-amber-200">{data.sacredText}</span>
              )}
            </div>
            <h1 className="font-bold leading-tight text-white" style={{ fontSize: scale.name }}>
              {data.fullName || data.titleText || 'परिचय पत्र'}
            </h1>
            <p className="text-xs text-teal-100 mt-1">
              {[data.titleText, data.occupation, data.workLocation].filter(Boolean).join(' • ')}
            </p>
          </div>
          <PhotoBox
            data={data}
            config={config}
            borderColor="#fcd34d"
            sizeClass="w-[102px] h-[122px]"
            darkBg
          />
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col px-9 pt-4 pb-7 gap-3">
        {(personalSection || religiousSection) && (
          <div className={hasTwoTopCols ? 'grid grid-cols-2 gap-6 items-start' : 'flex flex-col'}>
            {personalSection && (
              <div className="bg-white rounded-xl border border-teal-100 p-3.5 shadow-2xs">
                <h2
                  className="font-bold mb-1.5 pb-1 border-b"
                  style={{ color: accent, fontSize: scale.heading, borderColor: `${accent}30` }}
                >
                  {personalSection.title}
                </h2>
                <KeyValueRows
                  rows={personalSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth={hasTwoTopCols ? '104px' : '160px'}
                />
              </div>
            )}
            {religiousSection && (
              <div className="bg-white rounded-xl border border-purple-100 p-3.5 shadow-2xs">
                <h2
                  className="font-bold mb-1.5 pb-1 border-b"
                  style={{ color: plum, fontSize: scale.heading, borderColor: `${plum}30` }}
                >
                  {religiousSection.title}
                </h2>
                <KeyValueRows
                  rows={religiousSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={plum}
                  labelWidth={hasTwoTopCols ? '100px' : '160px'}
                />
              </div>
            )}
          </div>
        )}

        {bottomSections.map((sec) => (
          <div
            key={sec.key}
            className="bg-white rounded-xl border border-stone-200/80 px-4 py-2.5 shadow-2xs"
          >
            <h2
              className="font-bold mb-1 pb-0.5 border-b"
              style={{ color: accent, fontSize: scale.heading, borderColor: `${accent}25` }}
            >
              {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="162px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   10. CHANDANI PASTEL (चांदणी पेस्टल - Soft Lavender Cards)
   ============================================================================ */
const ChandaniPastelTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#6b21a8';

  const personalSection = sections.find((s) => s.key === 'personal');
  const religiousSection = sections.find((s) => s.key === 'religious');
  const educationSection = sections.find((s) => s.key === 'education');
  const familySection = sections.find((s) => s.key === 'family');
  const bottomSections = sections.filter(
    (s) => s.key === 'contact' || s.key === 'expectations'
  );
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{
        background: `linear-gradient(160deg, #faf5ff 0%, #fdf2f8 55%, #fffbeb 100%)`,
        padding: '24px 30px',
      }}
    >
      {/* Top Card */}
      <div
        className="bg-white/95 rounded-2xl p-4 mb-3 flex items-center justify-between gap-5 shadow-xs"
        style={{ border: `1.5px solid ${accent}33` }}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <ScaledSacredIcon data={data} color={accent} baseSize={28} />
            {data.sacredText && (
              <span className="text-xs font-semibold" style={{ color: accent }}>
                {data.sacredText}
              </span>
            )}
          </div>
          <h1 className="font-bold leading-tight text-stone-900" style={{ fontSize: scale.name }}>
            {data.fullName || 'पूर्ण नाव'}
          </h1>
          <p className="text-xs font-medium mt-1" style={{ color: accent }}>
            {[data.titleText, data.birthDate, data.height].filter(Boolean).join('  •  ')}
          </p>
        </div>
        <PhotoBox
          data={data}
          config={config}
          borderColor={`${accent}66`}
          sizeClass="w-[96px] h-[114px]"
        />
      </div>

      {/* Card Grid */}
      <div className="flex-1 flex flex-col gap-2.5">
        {personalSection && (
          <div
            className="bg-white/95 rounded-2xl px-4 py-2.5 shadow-xs"
            style={{ border: `1px solid ${accent}26` }}
          >
            <h2 className="font-bold mb-1" style={{ color: accent, fontSize: scale.heading }}>
              ✦ {personalSection.title}
            </h2>
            <KeyValueRows
              rows={personalSection.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="156px"
            />
          </div>
        )}

        {(religiousSection || educationSection) && (
          <div
            className={
              religiousSection && educationSection
                ? 'grid grid-cols-2 gap-2.5 items-stretch'
                : 'flex flex-col'
            }
          >
            {religiousSection && (
              <div
                className="bg-white/95 rounded-2xl px-4 py-2.5 shadow-xs"
                style={{ border: `1px solid ${accent}26` }}
              >
                <h2 className="font-bold mb-1" style={{ color: accent, fontSize: scale.heading }}>
                  ✦ {religiousSection.title}
                </h2>
                <KeyValueRows
                  rows={religiousSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth={educationSection ? '100px' : '156px'}
                />
              </div>
            )}
            {educationSection && (
              <div
                className="bg-white/95 rounded-2xl px-4 py-2.5 shadow-xs"
                style={{ border: `1px solid ${accent}26` }}
              >
                <h2 className="font-bold mb-1" style={{ color: accent, fontSize: scale.heading }}>
                  ✦ {educationSection.title}
                </h2>
                <KeyValueRows
                  rows={educationSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor={accent}
                  labelWidth={religiousSection ? '102px' : '156px'}
                />
              </div>
            )}
          </div>
        )}

        {familySection && (
          <div
            className="bg-white/95 rounded-2xl px-4 py-2.5 shadow-xs"
            style={{ border: `1px solid ${accent}26` }}
          >
            <h2 className="font-bold mb-1" style={{ color: accent, fontSize: scale.heading }}>
              ✦ {familySection.title}
            </h2>
            <KeyValueRows
              rows={familySection.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="156px"
            />
          </div>
        )}

        {bottomSections.map((sec) => (
          <div
            key={sec.key}
            className="bg-white/95 rounded-2xl px-4 py-2.5 shadow-xs"
            style={{ border: `1px solid ${accent}26` }}
          >
            <h2 className="font-bold mb-1" style={{ color: accent, fontSize: scale.heading }}>
              ✦ {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="156px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   11. MANDIR SHILP / TORAN MANGAL (तोरण मंगल - Festive Toran)
   ============================================================================ */
const MandirShilpTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#b91c1c';
  const saffron = '#ea580c';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '10px' : '8px';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fff9f2', padding: '16px 34px 24px 34px' }}
    >
      <div
        className="pointer-events-none absolute inset-3"
        style={{ border: `2px solid ${accent}` }}
      />

      {/* Mango-leaf & Marigold Toran Garland */}
      <div className="relative z-10 px-1">
        <ToranGarland accentColor={accent} />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center pb-1">
        <div className="flex items-center justify-center gap-2">
          <ScaledSacredIcon data={data} color={accent} baseSize={32} />
          <div>
            {data.sacredText && (
              <p className="text-xs font-bold" style={{ color: accent }}>
                {data.sacredText}
              </p>
            )}
            <h1 className="font-bold" style={{ color: saffron, fontSize: '18px' }}>
              {data.titleText || 'परिचय पत्र'}
            </h1>
          </div>
        </div>
        <OrnamentalDivider color={saffron} width={220} />
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pt-1" style={{ gap: compactSecGap }}>
        {personalSection && (
          <div className="flex items-start justify-between gap-5">
            <div className="flex-1">
              <h2
                className="font-bold px-2.5 py-0.5 rounded mb-1.5 inline-block"
                style={{
                  backgroundColor: `${saffron}18`,
                  color: accent,
                  fontSize: scale.heading,
                  borderLeft: `3.5px solid ${accent}`,
                }}
              >
                {personalSection.title}
              </h2>
              <KeyValueRows
                rows={personalSection.rows}
                textSize={scale.text}
                rowGap={compactRowGap}
                labelColor={accent}
                labelWidth="148px"
              />
            </div>
            <PhotoBox
              data={data}
              config={config}
              borderColor={saffron}
              sizeClass="w-[120px] h-[146px]"
            />
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <h2
              className="font-bold px-2.5 py-0.5 rounded mb-1 inline-block"
              style={{
                backgroundColor: `${saffron}18`,
                color: accent,
                fontSize: scale.heading,
                borderLeft: `3.5px solid ${accent}`,
              }}
            >
              {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="164px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   12. MIDNIGHT GOLD / SUVARNA SHIKHAR (सुवर्ण शिखर - Obsidian & Gold)
   ============================================================================ */
const MidnightGoldTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#1c1917';
  const gold = '#d97706';

  const personalSection = sections.find((s) => s.key === 'personal');
  const religiousSection = sections.find((s) => s.key === 'religious');
  const bottomSections = sections.filter(
    (s) => s.key !== 'personal' && s.key !== 'religious'
  );
  const hasTwoTopCols = Boolean(personalSection && religiousSection);
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col bg-white">
      {/* Dark Charcoal & Gold Header */}
      <div
        className="px-9 py-5 text-white flex items-center justify-between gap-6 shrink-0"
        style={{
          backgroundColor: accent,
          borderBottom: `4px solid ${gold}`,
        }}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <ScaledSacredIcon data={data} color="#fbbf24" baseSize={28} />
            {data.sacredText && (
              <span className="text-xs font-semibold text-amber-300 tracking-wide">
                {data.sacredText}
              </span>
            )}
          </div>
          <h1 className="font-bold leading-tight text-white" style={{ fontSize: scale.name }}>
            {data.fullName || data.titleText || 'परिचय पत्र'}
          </h1>
          <p className="text-xs text-stone-300 mt-1">
            {[data.titleText, data.education, data.workLocation].filter(Boolean).join('  |  ')}
          </p>
        </div>

        <PhotoBox
          data={data}
          config={config}
          borderColor="#fbbf24"
          sizeClass="w-[100px] h-[120px]"
          darkBg
        />
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col px-9 py-5 gap-3.5">
        {(personalSection || religiousSection) && (
          <div className={hasTwoTopCols ? 'grid grid-cols-2 gap-7 items-start' : 'flex flex-col'}>
            {personalSection && (
              <div>
                <h2
                  className="font-bold uppercase tracking-wide pb-1 mb-2"
                  style={{ color: accent, fontSize: scale.heading, borderBottom: `2px solid ${gold}` }}
                >
                  {personalSection.title}
                </h2>
                <KeyValueRows
                  rows={personalSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor="#57534e"
                  labelWidth={hasTwoTopCols ? '106px' : '160px'}
                />
              </div>
            )}
            {religiousSection && (
              <div>
                <h2
                  className="font-bold uppercase tracking-wide pb-1 mb-2"
                  style={{ color: accent, fontSize: scale.heading, borderBottom: `2px solid ${gold}` }}
                >
                  {religiousSection.title}
                </h2>
                <KeyValueRows
                  rows={religiousSection.rows}
                  textSize={scale.text}
                  rowGap={compactRowGap}
                  labelColor="#57534e"
                  labelWidth={hasTwoTopCols ? '102px' : '160px'}
                />
              </div>
            )}
          </div>
        )}

        {bottomSections.map((sec) => (
          <div key={sec.key}>
            <h2
              className="font-bold uppercase tracking-wide pb-1 mb-1.5"
              style={{ color: accent, fontSize: scale.heading, borderBottom: `1.5px solid ${gold}99` }}
            >
              {sec.title}
            </h2>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor="#57534e"
              labelWidth="164px"
            />
          </div>
        ))}
      </div>

      <div className="h-2 w-full shrink-0" style={{ backgroundColor: accent }} />
    </div>
  );
};

/* ============================================================================
   13. MANGALMURTI GANESH (मंगलमूर्ती गणेश - Dedicated Ganesh Crest & Watermark)
   ============================================================================ */
const MangalmurtiGaneshTemplate: React.FC<BiodataCanvasProps> = ({ data, config }) => {
  const sections = buildBiodataSections(data, config);
  const scale = getScaleFactors(config.fontScale);
  const accent = config.accentColor || '#991b1b';
  const gold = '#d97706';

  const personalSection = sections.find((s) => s.key === 'personal');
  const otherSections = sections.filter((s) => s.key !== 'personal');
  const compactRowGap = config.fontScale === 'large' ? '3.5px' : '2.5px';
  const compactSecGap = config.fontScale === 'large' ? '11px' : '8.5px';
  const watermarkType = data.sacredIcon === 'none' ? 'ganesh-mandala' : data.sacredIcon;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: '#fffaf1', padding: '22px 34px 26px 34px' }}
    >
      {/* Large Subtle Centered Ganesh Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]">
        <SacredIcon type={watermarkType} color={accent} size={420} />
      </div>

      {/* Double Kumkum & Gold Border */}
      <div
        className="pointer-events-none absolute inset-3 rounded-lg"
        style={{ border: `2.5px solid ${accent}` }}
      />
      <div
        className="pointer-events-none absolute inset-[18px] rounded-md"
        style={{ border: `1px solid ${gold}` }}
      />

      <CornerFlourish color={gold} position="tl" size={68} />
      <CornerFlourish color={gold} position="tr" size={68} />
      <CornerFlourish color={gold} position="bl" size={68} />
      <CornerFlourish color={gold} position="br" size={68} />

      {/* Grand Ganesh Medallion Header */}
      <div className="relative z-10 flex flex-col items-center text-center pb-1">
        <div className="flex items-center justify-center gap-4 w-full px-8">
          <div className="flex-1 h-[1.5px]" style={{ background: `linear-gradient(90deg, transparent, ${gold})` }} />
          <div
            className="rounded-full flex items-center justify-center shadow-xs shrink-0"
            style={{
              width: `${Math.round(42 * (data.sacredIconScale ?? 1)) + 16}px`,
              height: `${Math.round(42 * (data.sacredIconScale ?? 1)) + 16}px`,
              backgroundColor: '#fff7e6',
              border: `2px solid ${gold}`,
              boxShadow: `0 0 0 3px ${accent}22`,
            }}
          >
            <ScaledSacredIcon
              data={data}
              overrideType={data.sacredIcon === 'none' ? 'ganesh-mandala' : data.sacredIcon}
              color={accent}
              baseSize={42}
            />
          </div>
          <div className="flex-1 h-[1.5px]" style={{ background: `linear-gradient(270deg, transparent, ${gold})` }} />
        </div>

        {data.sacredText && (
          <p className="text-xs font-bold mt-1" style={{ color: accent }}>
            {data.sacredText}
          </p>
        )}
        {data.titleText && (
          <h1 className="font-bold tracking-wider" style={{ color: gold, fontSize: '18.5px' }}>
            {data.titleText}
          </h1>
        )}
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pt-1" style={{ gap: compactSecGap }}>
        {personalSection && (
          <div className="flex items-start justify-between gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="px-3 py-0.5 rounded-full font-bold text-white"
                  style={{ backgroundColor: accent, fontSize: scale.heading }}
                >
                  {personalSection.title}
                </span>
                <div className="flex-1 h-px" style={{ backgroundColor: `${gold}77` }} />
              </div>
              <KeyValueRows
                rows={personalSection.rows}
                textSize={scale.text}
                rowGap={compactRowGap}
                labelColor={accent}
                labelWidth="148px"
              />
            </div>
            <PhotoBox
              data={data}
              config={config}
              borderColor={gold}
              sizeClass="w-[122px] h-[148px]"
            />
          </div>
        )}

        {otherSections.map((sec) => (
          <div key={sec.key}>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-3 py-0.5 rounded-full font-bold text-white"
                style={{ backgroundColor: accent, fontSize: scale.heading }}
              >
                {sec.title}
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: `${gold}77` }} />
            </div>
            <KeyValueRows
              rows={sec.rows}
              textSize={scale.text}
              rowGap={compactRowGap}
              labelColor={accent}
              labelWidth="164px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   MAIN A4 SHEET WRAPPER (794px x 1123px exact A4 aspect ratio)
   ============================================================================ */
export const BiodataA4Sheet = React.forwardRef<HTMLDivElement, BiodataCanvasProps>(
  ({ data, config }, ref) => {
    const fontClass = getFontClass(config.fontStyle);

    const renderTemplate = () => {
      switch (config.templateId) {
        case 'peshwai-saffron':
          return <PeshwaiSaffronTemplate data={data} config={config} />;
        case 'suvarna-moti':
          return <SuvarnaMotiTemplate data={data} config={config} />;
        case 'modern-navy':
          return <ModernNavyTemplate data={data} config={config} />;
        case 'pushpa-bahar':
          return <PushpaBaharTemplate data={data} config={config} />;
        case 'minimal-editorial':
          return <MinimalEditorialTemplate data={data} config={config} />;
        case 'maratha-shahi':
          return <MarathaShahiTemplate data={data} config={config} />;
        case 'tulsi-vrindavan':
          return <TulsiVrindavanTemplate data={data} config={config} />;
        case 'morpankhi-utsav':
          return <MorpankhiUtsavTemplate data={data} config={config} />;
        case 'chandani-pastel':
          return <ChandaniPastelTemplate data={data} config={config} />;
        case 'mandir-shilp':
          return <MandirShilpTemplate data={data} config={config} />;
        case 'midnight-gold':
          return <MidnightGoldTemplate data={data} config={config} />;
        case 'mangalmurti-ganesh':
          return <MangalmurtiGaneshTemplate data={data} config={config} />;
        case 'royal-paithani':
        default:
          return <RoyalPaithaniTemplate data={data} config={config} />;
      }
    };

    return (
      <div
        ref={ref}
        className={`print-only-container ${fontClass} bg-white shadow-2xl select-none`}
        style={{
          width: '794px',
          height: '1123px',
          boxSizing: 'border-box',
        }}
      >
        {renderTemplate()}
      </div>
    );
  }
);

BiodataA4Sheet.displayName = 'BiodataA4Sheet';
