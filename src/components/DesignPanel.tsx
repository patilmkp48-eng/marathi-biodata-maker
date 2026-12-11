import React, { useState } from 'react';
import { Check, Palette, Type, Image, Languages, EyeOff, LayoutGrid, Rows3 } from 'lucide-react';
import { ACCENT_COLORS, TEMPLATES } from '../data/presets';
import type {
  BiodataLanguage,
  DesignConfig,
  FontScale,
  FontStyle,
  PhotoShape,
  TemplateId,
} from '../types/biodata';

interface DesignPanelProps {
  config: DesignConfig;
  onChange: (next: DesignConfig) => void;
  compactBar?: boolean;
}

export const TemplatePickerStrip: React.FC<{
  selectedId: TemplateId;
  onSelect: (id: TemplateId) => void;
}> = ({ selectedId, onSelect }) => {
  const [showAllGrid, setShowAllGrid] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between px-1 mb-1.5">
        <span className="text-xs font-bold text-stone-700">
          बायोडाटा डिझाईन निवडा ({TEMPLATES.length} डिझाईन्स)
        </span>
        <button
          type="button"
          onClick={() => setShowAllGrid((v) => !v)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-md px-2 py-0.5 transition"
        >
          {showAllGrid ? (
            <>
              <Rows3 className="w-3 h-3" />
              ओळीत पहा
            </>
          ) : (
            <>
              <LayoutGrid className="w-3 h-3" />
              सर्व {TEMPLATES.length} डिझाईन्स पहा
            </>
          )}
        </button>
      </div>

      <div
        className={
          showAllGrid
            ? 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 max-h-56 overflow-y-auto p-1'
            : 'flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5 px-1'
        }
      >
        {TEMPLATES.map((tpl) => {
          const active = tpl.id === selectedId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelect(tpl.id)}
              title={tpl.taglineMr}
              className={`group shrink-0 flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all ${
                active
                  ? 'border-amber-700 bg-amber-50/90 shadow-sm ring-2 ring-amber-500/25'
                  : 'border-stone-200 bg-white hover:border-amber-400 hover:bg-stone-50'
              }`}
            >
              {/* Mini thumbnail swatch */}
              <div
                className="w-8 h-10 rounded-md shrink-0 relative overflow-hidden shadow-xs"
                style={{
                  background: tpl.previewBg,
                  border: `2px solid ${tpl.previewBorder}`,
                }}
              >
                {active && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white drop-shadow" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-stone-900 truncate">
                  {tpl.nameMr}
                </div>
                <div className="text-[10px] text-stone-500 truncate">
                  {tpl.nameEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const DesignCustomizerBar: React.FC<DesignPanelProps> = ({
  config,
  onChange,
}) => {
  const update = <K extends keyof DesignConfig>(key: K, val: DesignConfig[K]) => {
    onChange({ ...config, [key]: val });
  };

  const fontOptions: Array<{ id: FontStyle; label: string }> = [
    { id: 'serif', label: 'पारंपारिक (Serif)' },
    { id: 'tiro', label: 'तिरो मराठी (Classic)' },
    { id: 'sans', label: 'आधुनिक (Clean)' },
  ];

  const scaleOptions: Array<{ id: FontScale; label: string }> = [
    { id: 'compact', label: 'लहान' },
    { id: 'normal', label: 'मध्यम' },
    { id: 'large', label: 'मोठा' },
  ];

  const shapeOptions: Array<{ id: PhotoShape; label: string }> = [
    { id: 'arch', label: 'कमान' },
    { id: 'rounded', label: 'गोलाकार कोपरे' },
    { id: 'circle', label: 'वर्तुळ' },
    { id: 'square', label: 'चौकोनी' },
  ];

  const langOptions: Array<{ id: BiodataLanguage; label: string }> = [
    { id: 'mr', label: 'मराठी लेबल्स' },
    { id: 'en', label: 'English Labels' },
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 shadow-xs">
      {/* Accent Color */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
          <Palette className="w-3.5 h-3.5 text-amber-700" />
          रंग:
        </span>
        <div className="flex items-center gap-1.5">
          {ACCENT_COLORS.map((c) => {
            const active = config.accentColor.toLowerCase() === c.value.toLowerCase();
            return (
              <button
                key={c.value}
                type="button"
                title={c.name}
                onClick={() => update('accentColor', c.value)}
                className={`w-5 h-5 rounded-full border transition-transform ${
                  active ? 'scale-125 ring-2 ring-offset-1 ring-stone-700' : 'hover:scale-110'
                }`}
                style={{ backgroundColor: c.value, borderColor: 'rgba(0,0,0,0.15)' }}
              />
            );
          })}
          <input
            type="color"
            value={config.accentColor}
            onChange={(e) => update('accentColor', e.target.value)}
            title="इतर रंग निवडा"
            className="w-6 h-6 p-0 border-0 bg-transparent cursor-pointer rounded"
          />
        </div>
      </div>

      {/* Font Family */}
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
          <Type className="w-3.5 h-3.5 text-amber-700" />
          फॉन्ट:
        </span>
        <select
          value={config.fontStyle}
          onChange={(e) => update('fontStyle', e.target.value as FontStyle)}
          className="text-xs font-medium border border-stone-300 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-amber-600"
        >
          {fontOptions.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
        <select
          value={config.fontScale}
          onChange={(e) => update('fontScale', e.target.value as FontScale)}
          className="text-xs font-medium border border-stone-300 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-amber-600"
          title="अक्षरांचा आकार"
        >
          {scaleOptions.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Photo Frame */}
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
          <Image className="w-3.5 h-3.5 text-amber-700" />
          फोटो फ्रेम:
        </span>
        <select
          value={config.photoShape}
          onChange={(e) => update('photoShape', e.target.value as PhotoShape)}
          className="text-xs font-medium border border-stone-300 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-amber-600"
        >
          {shapeOptions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {/* Language Labels */}
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
          <Languages className="w-3.5 h-3.5 text-amber-700" />
        </span>
        <select
          value={config.language}
          onChange={(e) => update('language', e.target.value as BiodataLanguage)}
          className="text-xs font-medium border border-stone-300 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-amber-600"
        >
          {langOptions.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {/* Hide empty fields */}
      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 cursor-pointer ml-auto">
        <input
          type="checkbox"
          checked={config.hideEmptyFields}
          onChange={(e) => update('hideEmptyFields', e.target.checked)}
          className="accent-amber-700 rounded"
        />
        <EyeOff className="w-3.5 h-3.5 text-stone-500" />
        रिकामे रकाने लपवा
      </label>
    </div>
  );
};

export const MobileDesignsView: React.FC<{
  config: DesignConfig;
  onSelectTemplate: (id: TemplateId) => void;
  onChangeConfig: (next: DesignConfig) => void;
  onGoPreview: () => void;
}> = ({ config, onSelectTemplate, onChangeConfig, onGoPreview }) => {
  const update = <K extends keyof DesignConfig>(key: K, val: DesignConfig[K]) => {
    onChangeConfig({ ...config, [key]: val });
  };

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-stone-900">
            डिझाईन निवडा ({TEMPLATES.length})
          </h2>
          <p className="text-xs text-stone-500">
            कोणत्याही डिझाईनवर टॅप करा आणि प्रिव्ह्यू पहा
          </p>
        </div>
        <button
          type="button"
          onClick={onGoPreview}
          className="rounded-full bg-amber-700 text-white px-3.5 py-1.5 text-xs font-bold shadow-xs active:scale-95 transition"
        >
          पहा →
        </button>
      </div>

      {/* 2-Column Mobile Design Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        {TEMPLATES.map((tpl) => {
          const active = tpl.id === config.templateId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelectTemplate(tpl.id)}
              className={`relative flex flex-col rounded-2xl border p-2.5 text-left transition-all active:scale-[0.98] ${
                active
                  ? 'border-amber-700 bg-amber-50/90 ring-2 ring-amber-500/30 shadow-sm'
                  : 'border-stone-200 bg-white hover:border-amber-400'
              }`}
            >
              {/* Card Swatch Header */}
              <div
                className="w-full h-16 rounded-xl mb-2 relative overflow-hidden flex items-center justify-center"
                style={{
                  background: tpl.previewBg,
                  border: `2px solid ${tpl.previewBorder}`,
                }}
              >
                <div className="w-10/12 space-y-1 opacity-45">
                  <div className="h-1.5 w-1/2 mx-auto rounded bg-current" style={{ color: tpl.previewBorder }} />
                  <div className="h-1 w-full rounded bg-stone-500/40" />
                  <div className="h-1 w-4/5 rounded bg-stone-500/40" />
                </div>
                {active && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-amber-700 text-white flex items-center justify-center shadow">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-stone-900 leading-snug">
                {tpl.nameMr}
              </div>
              <div className="text-[10px] text-stone-500 leading-tight mt-0.5 line-clamp-2">
                {tpl.taglineMr}
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile Theme Customizer Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-3.5 flex flex-col gap-3.5 shadow-xs">
        <h3 className="text-xs font-extrabold text-stone-800 uppercase tracking-wide">
          रंग व फॉन्ट बदला
        </h3>

        {/* Color Swatches */}
        <div>
          <span className="text-xs font-semibold text-stone-600 block mb-2">मुख्य रंग</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {ACCENT_COLORS.map((c) => {
              const active = config.accentColor.toLowerCase() === c.value.toLowerCase();
              return (
                <button
                  key={c.value}
                  type="button"
                  title={c.name}
                  onClick={() => update('accentColor', c.value)}
                  className={`w-7 h-7 rounded-full border transition-transform ${
                    active ? 'scale-115 ring-2 ring-offset-2 ring-stone-800' : ''
                  }`}
                  style={{ backgroundColor: c.value, borderColor: 'rgba(0,0,0,0.15)' }}
                />
              );
            })}
            <input
              type="color"
              value={config.accentColor}
              onChange={(e) => update('accentColor', e.target.value)}
              className="w-7 h-7 p-0 border-0 bg-transparent rounded-full cursor-pointer"
              title="इतर रंग"
            />
          </div>
        </div>

        {/* Font Style */}
        <div>
          <span className="text-xs font-semibold text-stone-600 block mb-1.5">अक्षर शैली (फॉन्ट)</span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'serif', label: 'पारंपारिक' },
                { id: 'tiro', label: 'तिरो मराठी' },
                { id: 'sans', label: 'आधुनिक' },
              ] as Array<{ id: FontStyle; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => update('fontStyle', f.id)}
                className={`py-2 px-2 rounded-xl text-xs font-semibold border transition ${
                  config.fontStyle === f.id
                    ? 'bg-amber-700 text-white border-amber-700'
                    : 'bg-stone-50 text-stone-700 border-stone-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Shape */}
        <div>
          <span className="text-xs font-semibold text-stone-600 block mb-1.5">फोटो फ्रेम</span>
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'arch', label: 'कमान' },
                { id: 'rounded', label: 'गोलाकार' },
                { id: 'circle', label: 'वर्तुळ' },
                { id: 'square', label: 'चौकोन' },
              ] as Array<{ id: PhotoShape; label: string }>
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => update('photoShape', p.id)}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-semibold border transition ${
                  config.photoShape === p.id
                    ? 'bg-amber-700 text-white border-amber-700'
                    : 'bg-stone-50 text-stone-700 border-stone-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size & Language */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-xs font-semibold text-stone-600 block mb-1">अक्षर आकार</span>
            <select
              value={config.fontScale}
              onChange={(e) => update('fontScale', e.target.value as FontScale)}
              className="w-full text-xs font-semibold border border-stone-300 rounded-xl px-2.5 py-2 bg-stone-50"
            >
              <option value="compact">लहान</option>
              <option value="normal">मध्यम</option>
              <option value="large">मोठा</option>
            </select>
          </div>
          <div>
            <span className="text-xs font-semibold text-stone-600 block mb-1">लेबल भाषा</span>
            <select
              value={config.language}
              onChange={(e) => update('language', e.target.value as BiodataLanguage)}
              className="w-full text-xs font-semibold border border-stone-300 rounded-xl px-2.5 py-2 bg-stone-50"
            >
              <option value="mr">मराठी लेबल्स</option>
              <option value="en">English Labels</option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 pt-1">
          <input
            type="checkbox"
            checked={config.hideEmptyFields}
            onChange={(e) => update('hideEmptyFields', e.target.checked)}
            className="w-4 h-4 accent-amber-700 rounded"
          />
          रिकामे रकाने बायोडाटावर लपवा
        </label>
      </div>
    </div>
  );
};
