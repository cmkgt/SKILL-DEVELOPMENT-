import React from 'react';
import { Sparkles } from 'lucide-react';
import { GradientConfig } from '../../types/layout';
import { GRADIENT_PRESETS } from '../../data/defaults';
import { buildGradientCss } from '../../utils/codeGenerator';
import { ColorField } from './ColorField';
import { SliderField } from './SliderField';

interface GradientEditorProps {
  gradient: GradientConfig;
  onChange: (next: GradientConfig) => void;
}

export const GradientEditor: React.FC<GradientEditorProps> = ({ gradient, onChange }) => {
  const previewCss = buildGradientCss(gradient);

  return (
    <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <Sparkles className="w-3.5 h-3.5 text-brand-500" />
          <span>Gradient Generator</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={gradient.enabled}
          onClick={() => onChange({ ...gradient, enabled: !gradient.enabled })}
          className={`relative w-9 h-5 rounded-full transition-colors ${
            gradient.enabled ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
              gradient.enabled ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      <div
        className="h-10 rounded-lg border border-slate-200 dark:border-slate-700 shadow-inner transition-all"
        style={{ background: previewCss, opacity: gradient.enabled ? 1 : 0.4 }}
      />

      <div className="grid grid-cols-6 gap-1.5">
        {GRADIENT_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            title={preset.name}
            onClick={() => onChange({ ...gradient, ...preset.gradient, enabled: true })}
            className="h-6 rounded-md border border-black/10 dark:border-white/10 hover:scale-105 transition-transform"
            style={{
              background:
                preset.gradient.type === 'radial'
                  ? `radial-gradient(circle, ${preset.gradient.startColor}, ${preset.gradient.endColor})`
                  : `linear-gradient(${preset.gradient.angle}deg, ${preset.gradient.startColor}, ${preset.gradient.endColor})`,
            }}
          />
        ))}
      </div>

      {gradient.enabled && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            {(['linear', 'radial'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ ...gradient, type: t })}
                className={`py-1.5 text-[11px] font-medium rounded-md border capitalize transition-colors ${
                  gradient.type === t
                    ? 'bg-brand-500/15 border-brand-500 text-brand-600 dark:text-brand-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Apply to</span>
            <div className="grid grid-cols-3 gap-1">
              {(['hero', 'button', 'background'] as const).map((target) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => onChange({ ...gradient, target })}
                  className={`py-1 text-[11px] font-medium rounded-md border capitalize transition-colors ${
                    gradient.target === target
                      ? 'bg-brand-500 text-white border-brand-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {target}
                </button>
              ))}
            </div>
          </div>

          {gradient.type === 'linear' && (
            <SliderField
              label="Angle"
              value={gradient.angle}
              min={0}
              max={360}
              unit="°"
              onChange={(angle) => onChange({ ...gradient, angle })}
            />
          )}

          <ColorField
            label="Start Color"
            value={gradient.startColor}
            onChange={(startColor) => onChange({ ...gradient, startColor })}
          />
          <ColorField
            label="End Color"
            value={gradient.endColor}
            onChange={(endColor) => onChange({ ...gradient, endColor })}
          />
        </div>
      )}
    </div>
  );
};
