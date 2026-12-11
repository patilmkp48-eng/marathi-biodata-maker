import React from 'react';
import { Delete, Space, X } from 'lucide-react';
import type { ActiveFieldTarget } from './MarathiTextField';

interface MarathiKeyboardProps {
  target: ActiveFieldTarget | null;
  onClose: () => void;
}

const VOWELS = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः'];
const MATRAS = ['ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'े', 'ै', 'ो', 'ौ', 'ं', 'ः', '्', 'ॅ', 'ॉ'];
const CONSONANTS = [
  'क', 'ख', 'ग', 'घ', 'ङ',
  'च', 'छ', 'ज', 'झ', 'ञ',
  'ट', 'ठ', 'ड', 'ढ', 'ण',
  'त', 'थ', 'द', 'ध', 'न',
  'प', 'फ', 'ब', 'भ', 'म',
  'य', 'र', 'ल', 'व', 'श',
  'ष', 'स', 'ह', 'ळ', 'क्ष',
  'ज्ञ', 'त्र', 'श्र',
];
const DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export const MarathiKeyboard: React.FC<MarathiKeyboardProps> = ({ target, onClose }) => {
  const handlePress = (ch: string) => {
    target?.insertText(ch);
  };

  return (
    <div
      className="rounded-xl border border-amber-300 bg-amber-50/95 p-3 shadow-md"
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-900">
          ऑन-स्क्रीन मराठी कीबोर्ड {target ? '(कोणत्याही रकान्यात क्लिक करून टाइप करा)' : '(प्रथम रकाना निवडा)'}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-md text-stone-500 hover:text-stone-900 hover:bg-amber-100"
          title="बंद करा"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        {/* Vowels & Digits */}
        <div className="flex flex-wrap gap-1">
          {VOWELS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => handlePress(v)}
              className="min-w-[28px] h-7 px-1.5 rounded bg-white border border-amber-200 text-xs font-bold text-stone-800 hover:bg-amber-700 hover:text-white transition"
            >
              {v}
            </button>
          ))}
        </div>

        {/* Matras */}
        <div className="flex flex-wrap gap-1">
          {MATRAS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handlePress(m)}
              className="min-w-[28px] h-7 px-1.5 rounded bg-amber-100/80 border border-amber-300 text-xs font-bold text-amber-950 hover:bg-amber-700 hover:text-white transition"
            >
              {m === '्' ? '् (हलंत)' : `क${m}`}
            </button>
          ))}
        </div>

        {/* Consonants */}
        <div className="flex flex-wrap gap-1">
          {CONSONANTS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handlePress(c)}
              className="min-w-[28px] h-7 px-1.5 rounded bg-white border border-stone-200 text-xs font-semibold text-stone-900 hover:bg-amber-700 hover:text-white transition"
            >
              {c}
            </button>
          ))}
        </div>

        {/* Digits + Space + Backspace */}
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {DIGITS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handlePress(d)}
              className="min-w-[26px] h-7 px-1.5 rounded bg-white border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-amber-700 hover:text-white transition"
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handlePress(' ')}
            className="ml-1 inline-flex items-center gap-1 px-3 h-7 rounded bg-white border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <Space className="w-3.5 h-3.5" />
            स्पेस
          </button>
          <button
            type="button"
            onClick={() => target?.backspace()}
            className="inline-flex items-center gap-1 px-2.5 h-7 rounded bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 hover:bg-rose-100"
          >
            <Delete className="w-3.5 h-3.5" />
            खोडा
          </button>
        </div>
      </div>
    </div>
  );
};
