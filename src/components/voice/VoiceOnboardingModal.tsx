'use client';

import React, { useState } from 'react';
import { Mic, MicOff, Check, X, Sparkles, Volume2, Globe } from 'lucide-react';

interface VoiceOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyExtractedData: (data: {
    businessName: string;
    category: string;
    city: string;
    state: string;
    phone: string;
    description: string;
  }) => void;
}

export const VoiceOnboardingModal: React.FC<VoiceOnboardingModalProps> = ({
  isOpen,
  onClose,
  onApplyExtractedData,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'as' | 'bn' | 'hi'>('en');
  const [isRecording, setIsRecording] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);

  if (!isOpen) return null;

  const sampleVoiceDemos = {
    as: 'মোৰ ব্যৱসায়ৰ নাম মাজুলী হেৰিটেজ উইভ্‌ছ। আমি মাজুলীৰ কমলাবাৰীত মুগা আৰু এৰী কাপোৰ বৈ তৈয়াৰ কৰোঁ। আমাৰ ফোন নম্বৰ ৯৪৩৫০ ৮৮৭১২।',
    bn: 'আমার ব্যবসার নাম শিলচর বাঁশ ও বেত শিল্প। আমরা আসামের শিলচরে পরিবেশবান্ধব আসবাব তৈরি করি। যোগাযোগ ৯৮৬৪০ ১২৩৪৫।',
    hi: 'मेरी दुकान का नाम काजीरंगा ऑर्गेनिक टी है। हम असम के गोलाघाट में बिना केमिकल की चाय उगाते हैं। फोन नंबर ९४३५१ ७७६५४।',
    en: 'My business is Artisan Craft & Roastery located in Portland, Oregon. We craft small-batch coffee and handmade ceramic goods. Contact is +1 503 555 0199.',
  };

  const handleStartSimulatedRecording = () => {
    setIsRecording(true);
    setSpokenText('');
    setExtractedData(null);

    // Simulate real speech capture
    setTimeout(() => {
      setSpokenText(sampleVoiceDemos[selectedLanguage]);
      setIsRecording(false);
      setIsProcessing(true);

      // Simulate AI structured parsing
      setTimeout(() => {
        setIsProcessing(false);
        setExtractedData({
          businessName: selectedLanguage === 'as' ? 'মাজুলী হেৰিটেজ উইভ্‌ছ (Heritage Weaves)' :
                        selectedLanguage === 'bn' ? 'শিলচর বাঁশ ও বেত শিল্প (Cane & Bamboo Crafts)' :
                        selectedLanguage === 'hi' ? 'ऑर्गेनिक टी एस्टेट (Organic Tea Estate)' :
                        'Artisan Craft & Roastery',
          category: selectedLanguage === 'hi' ? 'Food & Beverage' :
                    selectedLanguage === 'bn' ? 'Artisan & Handicrafts' :
                    'Retail & Boutiques',
          city: selectedLanguage === 'as' ? 'Guwahati' :
                selectedLanguage === 'bn' ? 'Silchar' :
                selectedLanguage === 'hi' ? 'Golaghat' : 'Portland',
          state: selectedLanguage === 'en' ? 'Oregon' : 'Assam',
          phone: selectedLanguage === 'hi' ? '+91 94351 77654' :
                 selectedLanguage === 'bn' ? '+91 98640 12345' :
                 selectedLanguage === 'as' ? '+91 94350 88712' :
                 '+1 503 555 0199',
          description: 'Authentic local artisan enterprise preserving traditional indigenous heritage and natural materials.',
        });
      }, 700);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 animate-in fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5" />
            Voice & Multilingual Onboarding
          </span>
          <h3 className="text-lg font-bold text-[#1E293B] mt-0.5">
            Speak in your Regional Language
          </h3>
          <p className="text-xs text-[#64748B]">
            Describe your shop, craft, location, and products. ONVER AI will transcribe and extract your business fields.
          </p>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 font-semibold">Language:</span>
          {[
            { id: 'en', label: 'English' },
            { id: 'as', label: 'অসমীয়া (Assamese)' },
            { id: 'bn', label: 'বাংলা (Bengali)' },
            { id: 'hi', label: 'हिन्दी (Hindi)' },
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelectedLanguage(lang.id as any)}
              className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                selectedLanguage === lang.id
                  ? 'bg-[#1E293B] text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Recording Center */}
        <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-slate-200 text-center space-y-3">
          <button
            type="button"
            onClick={handleStartSimulatedRecording}
            disabled={isRecording || isProcessing}
            className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white shadow-lg transition-all ${
              isRecording ? 'bg-rose-500 animate-pulse ring-4 ring-rose-200' : 'bg-[#D97706] hover:bg-[#B45309]'
            }`}
          >
            {isRecording ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
          </button>

          <p className="text-xs font-semibold text-[#1E293B]">
            {isRecording ? 'Listening... Speak about your business' :
             isProcessing ? 'Processing audio & extracting business fields...' :
             'Tap microphone to speak'}
          </p>

          {spokenText && (
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-left text-xs text-slate-700 italic">
              "{spokenText}"
            </div>
          )}
        </div>

        {/* Extracted Structured Fields Preview */}
        {extractedData && (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2 text-xs">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Extracted Structured Business Details:
            </span>
            <div className="space-y-1 text-emerald-950">
              <p><strong>Business Name:</strong> {extractedData.businessName}</p>
              <p><strong>Category:</strong> {extractedData.category}</p>
              <p><strong>Location:</strong> {extractedData.city}, {extractedData.state}</p>
              <p><strong>Phone:</strong> {extractedData.phone}</p>
            </div>

            <button
              onClick={() => {
                onApplyExtractedData(extractedData);
                onClose();
              }}
              className="w-full mt-2 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg"
            >
              Apply Extracted Fields to Form
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
