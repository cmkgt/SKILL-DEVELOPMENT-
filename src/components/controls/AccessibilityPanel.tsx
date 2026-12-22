import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Wrench } from 'lucide-react';
import { AuditIssue, AuditReport } from '../../types/layout';

interface AccessibilityPanelProps {
  report: AuditReport;
  onFix: (fixKey: NonNullable<AuditIssue['fixKey']>) => void;
}

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({ report, onFix }) => {
  const scoreColor =
    report.score >= 90
      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
      : report.score >= 70
      ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/30'
      : 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/30';

  return (
    <div className="space-y-3">
      <div className={`rounded-lg border p-3 flex items-center justify-between ${scoreColor}`}>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
            WCAG Readiness
          </div>
          <div className="text-2xl font-extrabold tabular-nums leading-tight">
            {report.score}%
          </div>
        </div>
        <div className="text-right text-[10.5px] font-mono space-y-0.5">
          <div>Text: {report.textContrastRatio}:1</div>
          <div>Btn: {report.buttonContrastRatio}:1</div>
          <div>Muted: {report.mutedContrastRatio}:1</div>
        </div>
      </div>

      <ul className="space-y-2">
        {report.issues.map((issue) => (
          <li
            key={issue.id}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 space-y-1.5"
          >
            <div className="flex items-start gap-2">
              {issue.level === 'pass' && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              )}
              {issue.level === 'warning' && (
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              )}
              {issue.level === 'fail' && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {issue.title}
                  </h4>
                  <span className="text-[10px] font-medium text-slate-400 shrink-0">
                    {issue.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {issue.detail}
                </p>
              </div>
            </div>
            {issue.fixKey && issue.fixLabel && (
              <button
                type="button"
                onClick={() => onFix(issue.fixKey!)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-300 hover:bg-brand-500 hover:text-white transition-colors"
              >
                <Wrench className="w-3 h-3" />
                {issue.fixLabel}
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
