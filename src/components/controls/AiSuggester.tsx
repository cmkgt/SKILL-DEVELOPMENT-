import React, { useState } from 'react';
import { Sparkles, Wand2, ArrowRight } from 'lucide-react';
import { AiSuggestion, generateLayoutSuggestions, QUICK_PROMPTS } from '../../data/aiSuggestions';
import { getTemplateById } from '../../data/templates';

interface AiSuggesterProps {
  onApply: (suggestion: AiSuggestion) => void;
}

export const AiSuggester: React.FC<AiSuggesterProps> = ({ onApply }) => {
  const [prompt, setPrompt] = useState('');
  const [results, setResults] = useState<AiSuggestion[]>(() =>
    generateLayoutSuggestions('SaaS landing page with gradient hero')
  );
  const [isThinking, setIsThinking] = useState(false);

  const handleSuggest = (text?: string) => {
    const query = (text ?? prompt).trim();
    if (!query) return;
    if (text) setPrompt(text);
    setIsThinking(true);
    window.setTimeout(() => {
      setResults(generateLayoutSuggestions(query));
      setIsThinking(false);
    }, 220);
  };

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-brand-500/25 bg-brand-500/5 p-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Layout Assistant</span>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
          Describe your website goal to get instant layout, palette, and typography recommendations. Works 100% offline.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSuggest();
        }}
        className="space-y-2"
      >
        <textarea
          rows={2}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Dark analytics dashboard for a startup..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 resize-none"
        />
        <button
          type="submit"
          disabled={!prompt.trim() || isThinking}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white transition-colors"
        >
          <Wand2 className="w-3.5 h-3.5" />
          {isThinking ? 'Analyzing...' : 'Suggest Layouts'}
        </button>
      </form>

      <div className="space-y-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Quick Ideas
        </span>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp}
              type="button"
              onClick={() => handleSuggest(qp)}
              className="text-left px-2 py-1 rounded-md text-[10.5px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 pt-1">
        {results.map((item) => {
          const tpl = getTemplateById(item.templateId);
          return (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {item.title}
                  </h4>
                  <span className="inline-block mt-0.5 text-[10px] font-mono text-brand-600 dark:text-brand-400">
                    {tpl.name} &middot; {tpl.layoutTech}
                  </span>
                </div>
                <div
                  className="w-6 h-6 rounded-md shrink-0 border border-black/10"
                  style={{
                    background: item.gradientEnabled
                      ? `linear-gradient(135deg, ${item.gradientStart}, ${item.gradientEnd})`
                      : item.gradientStart,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.reason}
              </p>
              <button
                type="button"
                onClick={() => onApply(item)}
                className="w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-brand-500 hover:text-white text-slate-700 dark:text-slate-200 transition-colors"
              >
                Apply Suggestion
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
