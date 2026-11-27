'use client';

import React from 'react';
import { X } from 'lucide-react';

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const TONE_CLASSES: Record<BadgeTone, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-rose-50 text-rose-700 border-rose-200',
  info: 'bg-amber-50 text-[#D97706] border-amber-200',
  neutral: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function StatusBadge({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border whitespace-nowrap ${TONE_CLASSES[tone]}`}
    >
      {label}
    </span>
  );
}

export function getStatusTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (['approved', 'verified', 'completed', 'settled', 'paid', 'resolved'].includes(s)) return 'success';
  if (['submitted', 'under_review', 'quoted', 'awaiting_approval', 'revision_requested', 'contacted', 'open'].includes(s)) return 'warning';
  if (['rejected', 'suspended', 'failed', 'disputed', 'cancelled'].includes(s)) return 'danger';
  if (['in_progress', 'assigned', 'requested', 'new'].includes(s)) return 'info';
  return 'neutral';
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-[#E7E2D8] p-10 text-center">
      <Icon className="w-8 h-8 text-slate-300 mx-auto mb-3" />
      <p className="text-sm font-medium text-[#111827]">{title}</p>
      {description && <p className="text-xs text-[#64748B] mt-1 max-w-sm mx-auto">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className={`bg-white rounded-xl border border-[#E7E2D8] shadow-lg w-full ${maxWidth} overflow-hidden`}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-[#E7E2D8]">
          <div>
            <h3 className="text-sm font-semibold text-[#111827]">{title}</h3>
            {subtitle && <p className="text-xs text-[#64748B] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-md text-[#64748B] hover:text-[#111827] hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
