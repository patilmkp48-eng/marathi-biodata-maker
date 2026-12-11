import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ImagePlus,
  Keyboard,
  Languages,
  Maximize2,
  Move,
  Phone,
  Plus,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
  User,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  BLOOD_GROUP_OPTIONS,
  COMPLEXION_OPTIONS,
  GAN_OPTIONS,
  HEIGHT_OPTIONS,
  MANGAL_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  NADI_OPTIONS,
  NAKSHATRA_OPTIONS,
  RASHI_OPTIONS,
  SACRED_TEXT_PRESETS,
  TITLE_PRESETS,
} from '../data/presets';
import type { BiodataInfo, CustomField, SacredIconType } from '../types/biodata';
import { MarathiKeyboard } from './MarathiKeyboard';
import { MarathiTextField, type ActiveFieldTarget } from './MarathiTextField';
import { SacredIcon } from './SacredIcons';

interface BiodataFormProps {
  data: BiodataInfo;
  onChange: (updated: BiodataInfo) => void;
}

type SectionId = 'header' | 'personal' | 'religious' | 'education' | 'family' | 'contact';

const TextInput: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  marathiEnabled: boolean;
  disableTransliteration?: boolean;
  placeholder?: string;
  options?: string[];
  onFocusTarget: (target: ActiveFieldTarget) => void;
}> = ({
  label,
  value,
  onChange,
  marathiEnabled,
  disableTransliteration,
  placeholder,
  options,
  onFocusTarget,
}) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-stone-700">{label}</label>
    <MarathiTextField
      value={value}
      onChange={onChange}
      marathiEnabled={marathiEnabled}
      disableTransliteration={disableTransliteration}
      placeholder={placeholder}
      options={options}
      onFocusTarget={onFocusTarget}
    />
  </div>
);

const SelectOrCustom: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  marathiEnabled: boolean;
  placeholder?: string;
  onFocusTarget: (target: ActiveFieldTarget) => void;
}> = ({ label, value, onChange, options, marathiEnabled, placeholder, onFocusTarget }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-stone-700">{label}</label>
    <MarathiTextField
      value={value}
      onChange={onChange}
      marathiEnabled={marathiEnabled}
      options={options}
      placeholder={placeholder || 'निवडा किंवा मराठीत टाइप करा...'}
      onFocusTarget={onFocusTarget}
    />
  </div>
);

const SectionShell: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  rightExtra?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, icon, isOpen, onToggle, rightExtra, children }) => (
  <div className="rounded-xl border border-stone-200 bg-white shadow-xs">
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`w-full flex items-center justify-between px-4 py-3 bg-stone-50/70 hover:bg-amber-50/40 cursor-pointer transition select-none ${
        isOpen ? 'rounded-t-xl' : 'rounded-xl'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-bold text-stone-800">{title}</h3>
          <p className="text-[11px] text-stone-500">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        {rightExtra}
        <button
          type="button"
          onClick={onToggle}
          className="p-1 text-stone-500 hover:text-stone-800"
          aria-label="Toggle section"
        >
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </div>
    {isOpen && <div className="p-4 border-t border-stone-100 rounded-b-xl">{children}</div>}
  </div>
);

export const BiodataForm: React.FC<BiodataFormProps> = ({ data, onChange }) => {
  const [marathiEnabled, setMarathiEnabled] = useState(true);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeTarget, setActiveTarget] = useState<ActiveFieldTarget | null>(null);

  const [openSections, setOpenSections] = useState<Record<SectionId, boolean>>({
    header: true,
    personal: true,
    religious: false,
    education: false,
    family: false,
    contact: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const toggleSection = (id: SectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateField = <K extends keyof BiodataInfo>(key: K, value: BiodataInfo[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...data,
          photoDataUrl: reader.result,
          showPhoto: true,
          photoZoom: 1,
          photoOffsetX: 0,
          photoOffsetY: 0,
          photoRotate: 0,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const clampOffset = (val: number) => Math.max(-50, Math.min(50, Math.round(val)));

  const handlePhotoPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!data.photoDataUrl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: data.photoOffsetX ?? 0,
      origY: data.photoOffsetY ?? 0,
    };
  };

  const handlePhotoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    onChange({
      ...data,
      photoOffsetX: clampOffset(dragStateRef.current.origX + dx * 0.6),
      photoOffsetY: clampOffset(dragStateRef.current.origY + dy * 0.6),
    });
  };

  const handlePhotoPointerUp = () => {
    dragStateRef.current = null;
  };

  const addCustomField = (section: CustomField['section']) => {
    const next: CustomField = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      section,
      label: '',
      value: '',
    };
    updateField('customFields', [...data.customFields, next]);
  };

  const updateCustomField = (id: string, patch: Partial<CustomField>) => {
    updateField(
      'customFields',
      data.customFields.map((cf) => (cf.id === id ? { ...cf, ...patch } : cf))
    );
  };

  const removeCustomField = (id: string) => {
    updateField(
      'customFields',
      data.customFields.filter((cf) => cf.id !== id)
    );
  };

  const renderCustomFieldsEditor = (section: CustomField['section']) => {
    const items = data.customFields.filter((cf) => cf.section === section);
    return (
      <div className="mt-3 pt-3 border-t border-dashed border-stone-200">
        {items.map((cf) => (
          <div key={cf.id} className="grid grid-cols-[1fr_1.3fr_auto] gap-2 mb-2 items-start">
            <MarathiTextField
              value={cf.label}
              onChange={(val) => updateCustomField(cf.id, { label: val })}
              marathiEnabled={marathiEnabled}
              placeholder="शीर्षक (उदा. छंद)"
              className="px-2.5 py-1.5 text-xs"
              onFocusTarget={setActiveTarget}
            />
            <MarathiTextField
              value={cf.value}
              onChange={(val) => updateCustomField(cf.id, { value: val })}
              marathiEnabled={marathiEnabled}
              placeholder="माहिती भरा"
              className="px-2.5 py-1.5 text-xs"
              onFocusTarget={setActiveTarget}
            />
            <button
              type="button"
              onClick={() => removeCustomField(cf.id)}
              className="p-1.5 mt-0.5 text-stone-400 hover:text-red-600 rounded-md hover:bg-red-50 transition"
              title="काढून टाका"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addCustomField(section)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg px-3 py-1.5 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          नवीन रकाना जोडा (Custom Field)
        </button>
      </div>
    );
  };

  const sacredIconOptions: Array<{ value: SacredIconType; label: string }> = [
    { value: 'ganesh', label: 'शाही गणेश' },
    { value: 'ganesh-calligraphy', label: 'रेखीव वक्रतुंड' },
    { value: 'ganesh-leaf', label: 'पान-फूल गणेश' },
    { value: 'ganesh-mandala', label: 'मंगलमूर्ती चक्र' },
    { value: 'om', label: 'ॐ (ओम)' },
    { value: 'kalash', label: 'मंगल कलश' },
    { value: 'swastik', label: 'स्वस्तिक' },
    { value: 'none', label: 'चिन्ह नको' },
  ];

  return (
    <div className="flex flex-col gap-3 pb-8">
      {/* Sticky Marathi Typing Control Bar */}
      <div className="sticky top-0 z-20 flex flex-col gap-2">
        <div className="rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50/70 px-3.5 py-2.5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMarathiEnabled((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold border transition ${
                  marathiEnabled
                    ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                मराठी टायपिंग: {marathiEnabled ? 'चालू' : 'बंद'}
              </button>

              <button
                type="button"
                onClick={() => setShowKeyboard((k) => !k)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition ${
                  showKeyboard
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-amber-100/60'
                }`}
              >
                <Keyboard className="w-3.5 h-3.5" />
                मराठी कीबोर्ड
              </button>
            </div>

            <span className="text-[11px] font-medium text-amber-900/90">
              {marathiEnabled
                ? 'उदा. "patil" + Space → "पाटील"'
                : 'सध्या English मध्ये टाइप होईल'}
            </span>
          </div>
        </div>

        {showKeyboard && (
          <MarathiKeyboard
            target={activeTarget}
            onClose={() => setShowKeyboard(false)}
          />
        )}
      </div>

      {/* 1. Header & Photo */}
      <SectionShell
        title="१. शुभ आरंभ व फोटो"
        subtitle="देवचिन्ह, मंगल मथळा आणि प्रोफाइल फोटो"
        icon={<Sparkles className="w-4 h-4" />}
        isOpen={openSections.header}
        onToggle={() => toggleSection('header')}
      >
        <div className="flex flex-col gap-4">
          {/* Sacred Icon picker */}
          <div>
            <label className="text-xs font-semibold text-stone-700 block mb-1.5">
              श्री गणेश व शुभ चिन्ह निवडा
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {sacredIconOptions.map((opt) => {
                const active = data.sacredIcon === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateField('sacredIcon', opt.value)}
                    className={`flex flex-col items-center justify-center gap-1 px-1.5 py-2 rounded-xl text-[11px] font-semibold border transition ${
                      active
                        ? 'bg-amber-50 text-red-900 border-amber-700 ring-2 ring-amber-500/25 shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50 hover:border-amber-300'
                    }`}
                  >
                    {opt.value === 'none' ? (
                      <span className="h-7 flex items-center justify-center text-stone-400">
                        <X className="w-4 h-4" />
                      </span>
                    ) : (
                      <SacredIcon
                        type={opt.value}
                        color={active ? '#991b1b' : '#b45309'}
                        size={28}
                      />
                    )}
                    <span className="leading-tight text-center">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sacred Icon Size Control */}
            {data.sacredIcon !== 'none' && (
              <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-amber-950">
                    गणपती / शुभ चिन्हाचा आकार: {Math.round((data.sacredIconScale ?? 1) * 100)}%
                  </span>
                  <div className="flex items-center gap-1">
                    {[
                      { label: 'लहान', val: 0.75 },
                      { label: 'मध्यम', val: 1 },
                      { label: 'मोठा', val: 1.35 },
                      { label: 'भव्य', val: 1.6 },
                    ].map((preset) => {
                      const isMatch = Math.abs((data.sacredIconScale ?? 1) - preset.val) < 0.04;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => updateField('sacredIconScale', preset.val)}
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border transition ${
                            isMatch
                              ? 'bg-amber-700 text-white border-amber-700'
                              : 'bg-white text-stone-700 border-stone-200 hover:bg-amber-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={1.7}
                  step={0.05}
                  value={data.sacredIconScale ?? 1}
                  onChange={(e) => updateField('sacredIconScale', Number(e.target.value))}
                  aria-label="गणपती चिन्हाचा आकार"
                  className="w-full accent-amber-700 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SelectOrCustom
              label="मंगल ओळ / मथळा"
              value={data.sacredText}
              onChange={(v) => updateField('sacredText', v)}
              options={SACRED_TEXT_PRESETS}
              marathiEnabled={marathiEnabled}
              placeholder="|| श्री गणेशाय नमः ||"
              onFocusTarget={setActiveTarget}
            />
            <SelectOrCustom
              label="शीर्षक (Title)"
              value={data.titleText}
              onChange={(v) => updateField('titleText', v)}
              options={TITLE_PRESETS}
              marathiEnabled={marathiEnabled}
              placeholder="परिचय पत्र"
              onFocusTarget={setActiveTarget}
            />
          </div>

          {/* Photo upload */}
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-700">प्रोफाइल फोटो</span>
              <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.showPhoto}
                  onChange={(e) => updateField('showPhoto', e.target.checked)}
                  className="accent-amber-700 rounded"
                />
                बायोडाटावर फोटो दाखवा
              </label>
            </div>

            {data.showPhoto && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  {data.photoDataUrl ? (
                    <div
                      onPointerDown={handlePhotoPointerDown}
                      onPointerMove={handlePhotoPointerMove}
                      onPointerUp={handlePhotoPointerUp}
                      onPointerCancel={handlePhotoPointerUp}
                      title="फोटो सेट करण्यासाठी बोटाने किंवा माऊसने ड्रॅग करा"
                      className="relative w-24 h-28 rounded-xl overflow-hidden border-2 border-amber-600 bg-white shrink-0 cursor-grab active:cursor-grabbing touch-none select-none shadow-xs"
                    >
                      <img
                        src={data.photoDataUrl}
                        alt="Uploaded"
                        draggable={false}
                        className="w-full h-full object-cover object-center pointer-events-none"
                        style={{
                          transform: `translate(${data.photoOffsetX ?? 0}%, ${data.photoOffsetY ?? 0}%) scale(${data.photoZoom ?? 1}) rotate(${data.photoRotate ?? 0}deg)`,
                          transformOrigin: 'center center',
                        }}
                      />
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] text-center bg-black/55 text-white rounded px-1 py-0.5 pointer-events-none flex items-center justify-center gap-1">
                        <Move className="w-2.5 h-2.5" />
                        ड्रॅग करा
                      </span>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => updateField('photoDataUrl', '')}
                        className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5 hover:bg-red-600 transition"
                        title="फोटो काढा"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : null}

                  <div className="flex-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-lg border border-dashed border-amber-600 bg-white px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50 transition"
                    >
                      <ImagePlus className="w-4 h-4" />
                      {data.photoDataUrl ? 'दुसरा फोटो निवडा' : 'फोटो अपलोड करा (JPG / PNG)'}
                    </button>
                    <p className="text-[11px] text-stone-500 mt-1">
                      {data.photoDataUrl
                        ? 'फोटो ड्रॅग करून किंवा खालील झूम/दिशा बटणांनी हवा तसा सेट करा.'
                        : 'तुमचा फोटो तुमच्या ब्राउझरमध्येच सुरक्षित राहतो, कुठेही अपलोड होत नाही.'}
                    </p>
                  </div>
                </div>

                {/* Interactive Photo Framing Controls */}
                {data.photoDataUrl && (
                  <div className="rounded-xl border border-stone-200 bg-white p-3 flex flex-col gap-2.5">
                    {/* Zoom */}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-700 w-24 shrink-0">
                        <ZoomIn className="w-3.5 h-3.5 text-amber-700" />
                        झूम ({(data.photoZoom ?? 1).toFixed(2)}x)
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={2.5}
                        step={0.05}
                        value={data.photoZoom ?? 1}
                        onChange={(e) => updateField('photoZoom', Number(e.target.value))}
                        aria-label="फोटो झूम"
                        className="flex-1 accent-amber-700 cursor-pointer"
                      />
                    </div>

                    {/* Photo Box Size */}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-700 w-24 shrink-0">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-700" />
                        आकार ({Math.round((data.photoScale ?? 1) * 100)}%)
                      </span>
                      <input
                        type="range"
                        min={0.75}
                        max={1.3}
                        step={0.05}
                        value={data.photoScale ?? 1}
                        onChange={(e) => updateField('photoScale', Number(e.target.value))}
                        aria-label="फोटो फ्रेम आकार"
                        className="flex-1 accent-amber-700 cursor-pointer"
                      />
                    </div>

                    {/* Directional Move + Rotate + Reset */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-100">
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] font-semibold text-stone-600 mr-1">
                          सरकवा:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateField('photoOffsetX', clampOffset((data.photoOffsetX ?? 0) - 5))
                          }
                          className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-amber-50 text-stone-700"
                          title="डावीकडे सरकवा"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateField('photoOffsetY', clampOffset((data.photoOffsetY ?? 0) - 5))
                          }
                          className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-amber-50 text-stone-700"
                          title="वर सरकवा"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateField('photoOffsetY', clampOffset((data.photoOffsetY ?? 0) + 5))
                          }
                          className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-amber-50 text-stone-700"
                          title="खाली सरकवा"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateField('photoOffsetX', clampOffset((data.photoOffsetX ?? 0) + 5))
                          }
                          className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-amber-50 text-stone-700"
                          title="उजवीकडे सरकवा"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'photoRotate',
                              (((data.photoRotate ?? 0) + 90) % 360) as 0 | 90 | 180 | 270
                            )
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-200 bg-stone-50 hover:bg-amber-50 text-[11px] font-semibold text-stone-700"
                        >
                          <RotateCw className="w-3 h-3" />
                          ९०° फिरवा
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...data,
                              photoZoom: 1,
                              photoOffsetX: 0,
                              photoOffsetY: 0,
                              photoRotate: 0,
                              photoScale: 1,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-[11px] font-semibold text-stone-600"
                          title="फोटो सेटिंग मूळ स्थितीवर आणा"
                        >
                          <RotateCcw className="w-3 h-3" />
                          रीसेट
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </SectionShell>

      {/* 2. Personal Details */}
      <SectionShell
        title="२. वैयक्तिक माहिती"
        subtitle="नाव, जन्म तारीख, वेळ, उंची, रंग व इतर"
        icon={<User className="w-4 h-4" />}
        isOpen={openSections.personal}
        onToggle={() => toggleSection('personal')}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <TextInput
              label="पूर्ण नाव *"
              value={data.fullName}
              onChange={(v) => updateField('fullName', v)}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. purva rajesh deshmukh टाइप करून Space दाबा"
              onFocusTarget={setActiveTarget}
            />
          </div>
          <TextInput
            label="जन्म तारीख"
            value={data.birthDate}
            onChange={(v) => updateField('birthDate', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. १४ ऑगस्ट १९९९"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="वय (पर्यायी)"
            value={data.age}
            onChange={(v) => updateField('age', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. २७ वर्षे"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="जन्म वेळ"
            value={data.birthTime}
            onChange={(v) => updateField('birthTime', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. सकाळी ०८ वाजून २५ मिनिटे"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="जन्म ठिकाण"
            value={data.birthPlace}
            onChange={(v) => updateField('birthPlace', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. पुणे, महाराष्ट्र"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="उंची"
            value={data.height}
            onChange={(v) => updateField('height', v)}
            options={HEIGHT_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. ५ फूट ४ इंच"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="वर्ण / रंग"
            value={data.complexion}
            onChange={(v) => updateField('complexion', v)}
            options={COMPLEXION_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. गोरा / निमगोरा"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="रक्तगट"
            value={data.bloodGroup}
            onChange={(v) => updateField('bloodGroup', v)}
            options={BLOOD_GROUP_OPTIONS}
            marathiEnabled={false}
            placeholder="उदा. B+"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="वैवाहिक स्थिती"
            value={data.maritalStatus}
            onChange={(v) => updateField('maritalStatus', v)}
            options={MARITAL_STATUS_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="अविवाहित"
            onFocusTarget={setActiveTarget}
          />
          <div className="sm:col-span-2">
            <SelectOrCustom
              label="आहार / सवयी (पर्यायी)"
              value={data.diet}
              onChange={(v) => updateField('diet', v)}
              options={['शाकाहारी', 'शाकाहारी व मांसाहारी', 'निर्व्यसनी']}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. शाकाहारी"
              onFocusTarget={setActiveTarget}
            />
          </div>
        </div>
        {renderCustomFieldsEditor('personal')}
      </SectionShell>

      {/* 3. Religious & Kundali */}
      <SectionShell
        title="३. धार्मिक व कुंडली माहिती"
        subtitle="जात, गोत्र, देवक, रास, नक्षत्र, कुलदैवत"
        icon={<Sparkles className="w-4 h-4" />}
        isOpen={openSections.religious}
        onToggle={() => toggleSection('religious')}
        rightExtra={
          <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-stone-600 cursor-pointer bg-white px-2 py-1 rounded border border-stone-200">
            <input
              type="checkbox"
              checked={data.showReligiousSection}
              onChange={(e) => updateField('showReligiousSection', e.target.checked)}
              className="accent-amber-700"
            />
            दाखवा
          </label>
        }
      >
        {!data.showReligiousSection && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 mb-3">
            धार्मिक व कुंडली माहिती सध्या बायोडाटावर लपवलेली आहे. दाखवण्यासाठी वरील &ldquo;दाखवा&rdquo; चेकबॉक्स चालू करा.
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <TextInput
              label="धर्म / जात / पोटजात"
              value={data.religionCaste}
              onChange={(v) => updateField('religionCaste', v)}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. हिंदू - ९६ कुळी मराठा / ब्राह्मण / कुणबी"
              onFocusTarget={setActiveTarget}
            />
          </div>
          <TextInput
            label="गोत्र"
            value={data.gotra}
            onChange={(v) => updateField('gotra', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. कश्यप / भारद्वाज"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="देवक"
            value={data.devak}
            onChange={(v) => updateField('devak', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. पंचपल्लव / सूर्यफूल"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="रास"
            value={data.rashi}
            onChange={(v) => updateField('rashi', v)}
            options={RASHI_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="रास निवडा किंवा टाइप करा"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="नक्षत्र"
            value={data.nakshatra}
            onChange={(v) => updateField('nakshatra', v)}
            options={NAKSHATRA_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="नक्षत्र निवडा"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="गण"
            value={data.gan}
            onChange={(v) => updateField('gan', v)}
            options={GAN_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="देव / मनुष्य / राक्षस"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="नाडी"
            value={data.nadi}
            onChange={(v) => updateField('nadi', v)}
            options={NADI_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="आद्य / मध्य / अंत्य"
            onFocusTarget={setActiveTarget}
          />
          <SelectOrCustom
            label="मंगळ"
            value={data.mangal}
            onChange={(v) => updateField('mangal', v)}
            options={MANGAL_OPTIONS}
            marathiEnabled={marathiEnabled}
            placeholder="नाही / आहे / सौम्य"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="कुलदैवत"
            value={data.kuldaivat}
            onChange={(v) => updateField('kuldaivat', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. श्री तुळजाभवानी / श्री खंडोबा"
            onFocusTarget={setActiveTarget}
          />
        </div>
        {renderCustomFieldsEditor('religious')}
      </SectionShell>

      {/* 4. Education & Career */}
      <SectionShell
        title="४. शिक्षण व नोकरी / व्यवसाय"
        subtitle="शिक्षण, पद, कंपनी, वार्षिक उत्पन्न"
        icon={<Briefcase className="w-4 h-4" />}
        isOpen={openSections.education}
        onToggle={() => toggleSection('education')}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <TextInput
              label="शिक्षण"
              value={data.education}
              onChange={(v) => updateField('education', v)}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. बी.ई. (कॉम्प्युटर सायन्स), पुणे विद्यापीठ"
              onFocusTarget={setActiveTarget}
            />
          </div>
          <TextInput
            label="नोकरी / व्यवसाय"
            value={data.occupation}
            onChange={(v) => updateField('occupation', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. सॉफ्टवेअर इंजिनिअर / स्वतःचा व्यवसाय"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="कंपनी / संस्था (पर्यायी)"
            value={data.companyName}
            onChange={(v) => updateField('companyName', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. टी.सी.एस., पुणे"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="वार्षिक उत्पन्न (पर्यायी)"
            value={data.income}
            onChange={(v) => updateField('income', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. १२ लाख प्रति वर्ष"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="नोकरीचे ठिकाण"
            value={data.workLocation}
            onChange={(v) => updateField('workLocation', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. पुणे / मुंबई"
            onFocusTarget={setActiveTarget}
          />
        </div>
        {renderCustomFieldsEditor('education')}
      </SectionShell>

      {/* 5. Family Details */}
      <SectionShell
        title="५. कौटुंबिक माहिती"
        subtitle="आई-वडील, भावंडे, मामा (आजोळ) व मूळ गाव"
        icon={<Users className="w-4 h-4" />}
        isOpen={openSections.family}
        onToggle={() => toggleSection('family')}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextInput
            label="वडिलांचे नाव"
            value={data.fatherName}
            onChange={(v) => updateField('fatherName', v)}
            marathiEnabled={marathiEnabled}
            placeholder="श्री. ..."
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="वडिलांचा व्यवसाय / नोकरी"
            value={data.fatherOccupation}
            onChange={(v) => updateField('fatherOccupation', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. शेती / शासकीय सेवा / व्यवसाय"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="आईचे नाव"
            value={data.motherName}
            onChange={(v) => updateField('motherName', v)}
            marathiEnabled={marathiEnabled}
            placeholder="सौ. ..."
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="आईचा व्यवसाय / गृहिणी"
            value={data.motherOccupation}
            onChange={(v) => updateField('motherOccupation', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. गृहिणी / शिक्षिका"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="भाऊ"
            value={data.brothers}
            onChange={(v) => updateField('brothers', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. १ भाऊ (अविवाहित / विवाहित)"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="बहीण"
            value={data.sisters}
            onChange={(v) => updateField('sisters', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. १ बहीण (विवाहित)"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="मामाचे नाव / आजोळ"
            value={data.mamaName}
            onChange={(v) => updateField('mamaName', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. श्री. प्रकाशराव पाटील (रा. कोल्हापूर)"
            onFocusTarget={setActiveTarget}
          />
          <TextInput
            label="मूळ गाव"
            value={data.nativePlace}
            onChange={(v) => updateField('nativePlace', v)}
            marathiEnabled={marathiEnabled}
            placeholder="उदा. कराड, जि. सातारा"
            onFocusTarget={setActiveTarget}
          />
        </div>
        {renderCustomFieldsEditor('family')}
      </SectionShell>

      {/* 6. Contact & Expectations */}
      <SectionShell
        title="६. संपर्क माहिती व अपेक्षा"
        subtitle="पत्ता, मोबाईल नंबर आणि जोडीदाराबद्दल अपेक्षा"
        icon={<Phone className="w-4 h-4" />}
        isOpen={openSections.contact}
        onToggle={() => toggleSection('contact')}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-stone-700">संपूर्ण पत्ता</label>
            <MarathiTextField
              multiline
              rows={2}
              value={data.address}
              onChange={(v) => updateField('address', v)}
              marathiEnabled={marathiEnabled}
              placeholder="सध्याचा राहण्याचा पत्ता..."
              onFocusTarget={setActiveTarget}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <TextInput
              label="मोबाईल नंबर *"
              value={data.phone}
              onChange={(v) => updateField('phone', v)}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. +९१ ९८२३० १२३४५"
              onFocusTarget={setActiveTarget}
            />
            <TextInput
              label="ईमेल (पर्यायी)"
              value={data.email}
              onChange={(v) => updateField('email', v)}
              marathiEnabled={marathiEnabled}
              disableTransliteration
              placeholder="उदा. name@email.com"
              onFocusTarget={setActiveTarget}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-stone-700">
              जोडीदाराबद्दल अपेक्षा (पर्यायी)
            </label>
            <MarathiTextField
              multiline
              rows={2}
              value={data.expectations}
              onChange={(v) => updateField('expectations', v)}
              marathiEnabled={marathiEnabled}
              placeholder="उदा. सुशिक्षित, समजूतदार व सुसंस्कृत कुटुंबातील..."
              onFocusTarget={setActiveTarget}
            />
          </div>
        </div>
        {renderCustomFieldsEditor('contact')}
      </SectionShell>
    </div>
  );
};
