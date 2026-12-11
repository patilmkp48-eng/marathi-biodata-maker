import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  getActiveRomanToken,
  getMarathiSuggestions,
  transliterateWordOffline,
} from '../utils/marathiTransliteration';

export interface ActiveFieldTarget {
  insertText: (text: string) => void;
  backspace: () => void;
}

interface MarathiTextFieldProps {
  value: string;
  onChange: (next: string) => void;
  marathiEnabled: boolean;
  disableTransliteration?: boolean;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  options?: string[];
  className?: string;
  onFocusTarget?: (target: ActiveFieldTarget) => void;
}

export const MarathiTextField: React.FC<MarathiTextFieldProps> = ({
  value,
  onChange,
  marathiEnabled,
  disableTransliteration = false,
  multiline = false,
  rows = 2,
  placeholder,
  options,
  className = '',
  onFocusTarget,
}) => {
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeToken, setActiveToken] = useState<{
    token: string;
    start: number;
    end: number;
  } | null>(null);
  const [remoteResult, setRemoteResult] = useState<{
    token: string;
    list: string[];
  } | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const isImeActive = marathiEnabled && !disableTransliteration;

  const offlineSuggestions =
    isImeActive && activeToken ? transliterateWordOffline(activeToken.token) : [];
  const suggestions =
    isImeActive &&
    activeToken &&
    remoteResult?.token === activeToken.token &&
    remoteResult.list.length > 0
      ? remoteResult.list
      : offlineSuggestions;

  // Register cursor insertion helper for the optional On-Screen Marathi Keyboard
  const handleFocus = () => {
    if (!onFocusTarget) return;
    onFocusTarget({
      insertText: (txt: string) => {
        const el = inputRef.current;
        if (!el) return;
        const current = el.value;
        const start = el.selectionStart ?? current.length;
        const end = el.selectionEnd ?? current.length;
        const nextVal = current.slice(0, start) + txt + current.slice(end);
        onChange(nextVal);
        setActiveToken(null);
        requestAnimationFrame(() => {
          el.focus();
          const pos = start + txt.length;
          el.setSelectionRange(pos, pos);
        });
      },
      backspace: () => {
        const el = inputRef.current;
        if (!el) return;
        const current = el.value;
        const start = el.selectionStart ?? current.length;
        const end = el.selectionEnd ?? current.length;
        if (start !== end) {
          const nextVal = current.slice(0, start) + current.slice(end);
          onChange(nextVal);
          requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(start, start);
          });
        } else if (start > 0) {
          const nextVal = current.slice(0, start - 1) + current.slice(start);
          onChange(nextVal);
          requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(start - 1, start - 1);
          });
        }
      },
    });
  };

  // Close presets dropdown when clicking outside
  useEffect(() => {
    if (!showDropdown) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [showDropdown]);

  // Asynchronously enrich suggestions from online Marathi Input Tools when available
  useEffect(() => {
    if (!isImeActive || !activeToken) return;
    const tokenText = activeToken.token;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      getMarathiSuggestions(tokenText, controller.signal).then((res) => {
        if (!controller.signal.aborted && res.length > 0) {
          setRemoteResult({ token: tokenText, list: res });
          setSelectedIndex(0);
        }
      });
    }, 90);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [activeToken, isImeActive]);

  const commitReplacement = (replacement: string, appendSpace: boolean) => {
    if (!activeToken) return;
    const suffix = appendSpace ? ' ' : '';
    const nextVal =
      value.slice(0, activeToken.start) +
      replacement +
      suffix +
      value.slice(activeToken.end);

    const nextCursor = activeToken.start + replacement.length + suffix.length;
    onChange(nextVal);
    setActiveToken(null);
    setSelectedIndex(0);

    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.setSelectionRange(nextCursor, nextCursor);
      }
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const nextVal = e.target.value;
    const cursorPos = e.target.selectionStart ?? nextVal.length;
    onChange(nextVal);

    if (!isImeActive) {
      setActiveToken(null);
      return;
    }

    const tokenInfo = getActiveRomanToken(nextVal, cursorPos);
    setActiveToken(tokenInfo);
    setSelectedIndex(0);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!isImeActive || !activeToken || suggestions.length === 0) return;

    if (e.key === ' ') {
      e.preventDefault();
      const chosen = suggestions[selectedIndex] ?? suggestions[0];
      if (chosen) {
        commitReplacement(chosen, true);
      }
      return;
    }

    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      const chosen = suggestions[selectedIndex] ?? suggestions[0];
      if (chosen) {
        commitReplacement(chosen, false);
      }
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      if (suggestions.length > 1) {
        e.preventDefault();
        setSelectedIndex((idx) => (idx + 1) % suggestions.length);
      }
      return;
    }

    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      if (suggestions.length > 1) {
        e.preventDefault();
        setSelectedIndex((idx) => (idx - 1 + suggestions.length) % suggestions.length);
      }
      return;
    }

    if (e.key === 'Escape') {
      setActiveToken(null);
    }
  };

  const handleBlur = () => {
    // Auto-convert remaining Roman word on blur if IME is active
    if (isImeActive && activeToken && suggestions.length > 0) {
      const chosen = suggestions[selectedIndex] ?? suggestions[0];
      if (chosen) {
        const nextVal =
          value.slice(0, activeToken.start) + chosen + value.slice(activeToken.end);
        onChange(nextVal);
      }
    }
    setActiveToken(null);
  };

  const baseClass =
    'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition';

  return (
    <div ref={containerRef} className="relative">
      {multiline ? (
        <textarea
          ref={(node) => {
            inputRef.current = node;
          }}
          rows={rows}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={`${baseClass} resize-none ${className}`}
        />
      ) : (
        <div className="relative">
          <input
            ref={(node) => {
              inputRef.current = node;
            }}
            type="text"
            value={value}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            className={`${baseClass} ${options ? 'pr-8' : ''} ${className}`}
          />
          {options && options.length > 0 && (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                setShowDropdown((prev) => !prev);
              }}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded text-stone-400 hover:text-amber-800 hover:bg-amber-50 transition"
              title="पर्याय निवडा"
              tabIndex={-1}
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Transliteration Suggestion Bar */}
      {isImeActive && activeToken && suggestions.length > 0 && (
        <div
          className="absolute left-0 top-full mt-1 z-40 w-max max-w-full rounded-xl border border-amber-300 bg-white shadow-lg p-1.5 flex flex-wrap items-center gap-1"
          onMouseDown={(e) => e.preventDefault()}
        >
          {suggestions.map((word, idx) => (
            <button
              key={`${word}-${idx}`}
              type="button"
              onClick={() => commitReplacement(word, true)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                idx === selectedIndex
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'bg-amber-50/70 text-stone-800 hover:bg-amber-100'
              }`}
            >
              {word}
            </button>
          ))}
          <button
            type="button"
            onClick={() => commitReplacement(activeToken.token, true)}
            className="px-2 py-1 rounded-lg text-[11px] font-medium text-stone-500 hover:bg-stone-100 border border-stone-200"
            title="इंग्रजी शब्द तसाच ठेवा"
          >
            {activeToken.token}
          </button>
        </div>
      )}

      {/* Clickable Preset Options Dropdown */}
      {showDropdown && options && options.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 z-30 max-h-48 overflow-y-auto rounded-xl border border-stone-200 bg-white shadow-xl p-1">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(opt);
                setShowDropdown(false);
                setActiveToken(null);
              }}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                value === opt
                  ? 'bg-amber-100 text-amber-900 font-bold'
                  : 'text-stone-700 hover:bg-amber-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
