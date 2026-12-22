import React, { useEffect, useState } from 'react';

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

const HEX_PATTERN = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export const ColorField: React.FC<ColorFieldProps> = ({ label, value, onChange }) => {
  const [draft, setDraft] = useState(value);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    setDraft(value);
    setInvalid(false);
  }, [value]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    const normalized = raw.startsWith('#') ? raw : `#${raw}`;
    if (HEX_PATTERN.test(normalized)) {
      setInvalid(false);
      if (normalized.length === 7) {
        onChange(normalized.toLowerCase());
      } else {
        // expand #rgb to #rrggbb
        const expanded = `#${normalized[1]}${normalized[1]}${normalized[2]}${normalized[2]}${normalized[3]}${normalized[3]}`;
        onChange(expanded.toLowerCase());
      }
    } else {
      setInvalid(true);
    }
  };

  return (
    <label className="flex items-center justify-between gap-2 text-xs">
      <span className="text-slate-600 dark:text-slate-300 font-medium truncate">{label}</span>
      <div className="flex items-center gap-1.5 shrink-0">
        <div
          className={`flex items-center gap-1.5 px-1.5 py-1 rounded-md border bg-white dark:bg-slate-900 transition-colors ${
            invalid
              ? 'border-rose-500 ring-1 ring-rose-500/30'
              : 'border-slate-200 dark:border-slate-700 focus-within:border-brand-500'
          }`}
        >
          <input
            type="color"
            aria-label={`${label} picker`}
            value={HEX_PATTERN.test(value) && value.length === 7 ? value : '#4f46e5'}
            onChange={(e) => onChange(e.target.value)}
            className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent p-0"
          />
          <input
            type="text"
            aria-label={`${label} hex value`}
            value={draft}
            onChange={handleTextChange}
            onBlur={() => {
              if (invalid) {
                setDraft(value);
                setInvalid(false);
              }
            }}
            spellCheck={false}
            maxLength={7}
            className="w-[62px] bg-transparent font-mono text-[11px] uppercase text-slate-700 dark:text-slate-200 outline-none"
          />
        </div>
      </div>
    </label>
  );
};
