'use client';

import React, { useRef, useState } from 'react';
import { Upload, X, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { SafeImage } from './SafeImage';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface ImageUploaderProps {
  label: string;
  value?: string;
  folder?: string;
  aspectClass?: string;
  helperText?: string;
  onChange: (url: string) => void;
}

/**
 * Compresses an image client-side via canvas as a fast local fallback
 * when Supabase Storage is not yet configured.
 */
async function readCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageUploader({
  label,
  value,
  folder = 'general',
  aspectClass = 'h-32',
  helperText = 'JPG, PNG or WebP up to 5 MB',
  onChange,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleFile = async (file: File) => {
    setError('');
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Unsupported format. Please select a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError('Image is larger than 5 MB. Please choose a smaller file.');
      return;
    }

    setProgress(20);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      setProgress(55);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setProgress(100);
        onChange(data.url);
        setTimeout(() => setProgress(null), 400);
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (res.status === 503 || res.status === 401) {
        // Fallback to compressed local data URL when Supabase Storage isn't configured or in demo mode
        const dataUrl = await readCompressedDataUrl(file);
        setProgress(100);
        onChange(dataUrl);
        setTimeout(() => setProgress(null), 400);
        return;
      }

      setError(data.error || 'Upload failed.');
      setProgress(null);
    } catch {
      try {
        const dataUrl = await readCompressedDataUrl(file);
        setProgress(100);
        onChange(dataUrl);
        setTimeout(() => setProgress(null), 400);
      } catch {
        setError('Could not process selected image.');
        setProgress(null);
      }
    }
  };

  return (
    <div className="space-y-1.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-medium text-[#111827]">{label}</span>
        {value && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-rose-600 hover:underline inline-flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              <span>Remove</span>
            </button>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = '';
        }}
      />

      {value ? (
        <div className={`relative w-full ${aspectClass} rounded-lg border border-[#E5E7EB] overflow-hidden bg-slate-50`}>
          <SafeImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full ${aspectClass} rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition-colors flex flex-col items-center justify-center gap-1.5 text-[#64748B] px-3`}
        >
          <div className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#2563EB]">
            {progress !== null ? <Upload className="w-4 h-4 animate-pulse" /> : <ImageIcon className="w-4 h-4" />}
          </div>
          <span className="font-medium text-[#111827]">Click to upload image</span>
          <span className="text-[11px] text-[#64748B]">{helperText}</span>
        </button>
      )}

      {progress !== null && (
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2563EB] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && <p className="text-rose-600 text-[11px]">{error}</p>}
    </div>
  );
}
