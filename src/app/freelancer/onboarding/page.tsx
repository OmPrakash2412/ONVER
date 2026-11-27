'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthShell } from '@/components/auth/AuthShell';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/data-store';

const SKILL_OPTIONS = [
  'Website development',
  'UI/UX design',
  'Graphic design',
  'Branding',
  'Content writing',
  'Social media',
  'SEO',
  'Photography',
];

export default function FreelancerOnboardingPage() {
  const router = useRouter();
  const { user, refreshSession } = useAuth();

  const [institution, setInstitution] = useState('');
  const [course, setCourse] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState<string[]>(['Website development']);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!institution.trim() || !course.trim()) {
      setError('Institution and course are required.');
      return;
    }
    if (skills.length === 0) {
      setError('Select at least one skill.');
      return;
    }
    if (portfolioUrl && !/^https?:\/\/.+/.test(portfolioUrl)) {
      setError('Portfolio URL must start with http:// or https://');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/freelancer/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          institution: institution.trim(),
          course: course.trim(),
          portfolioUrl: portfolioUrl.trim(),
          bio: bio.trim(),
          skills,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not save profile.');
        return;
      }

      if (user) {
        dataStore.registerStudent({
          userId: user.id,
          fullName: user.fullName,
          email: user.email,
          phone: '',
          collegeInstitution: institution.trim(),
          course: course.trim(),
          academicYear: 'Student',
          bio: bio.trim() || 'ONVER Freelancer / Student Partner',
          portfolioUrl: portfolioUrl.trim() || undefined,
          skills,
          experienceSummary: 'Verified via ONVER email OTP onboarding.',
          isAvailable: true,
          verificationStatus: 'submitted',
        });
      }

      await refreshSession();
      router.push(data.redirectTo || '/freelancer/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Complete your freelancer profile"
      subtitle="Add your academic and skill details before accessing projects."
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="institution" className="block font-medium text-[#111827] mb-1">
            College / Institution *
          </label>
          <input
            id="institution"
            type="text"
            placeholder="e.g. Tezpur University"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor="course" className="block font-medium text-[#111827] mb-1">
            Course / Degree *
          </label>
          <input
            id="course"
            type="text"
            placeholder="e.g. B.Tech Computer Science"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label className="block font-medium text-[#111827] mb-1.5">Skills *</label>
          <div className="flex flex-wrap gap-1.5">
            {SKILL_OPTIONS.map((skill) => {
              const selected = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                    selected
                      ? 'bg-[#173B5D] text-white border-[#173B5D]'
                      : 'bg-white text-[#64748B] border-[#E5E7EB] hover:text-[#111827]'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="portfolio" className="block font-medium text-[#111827] mb-1">
            Portfolio URL (optional)
          </label>
          <input
            id="portfolio"
            type="url"
            placeholder="https://..."
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor="bio" className="block font-medium text-[#111827] mb-1">
            Short bio (optional)
          </label>
          <textarea
            id="bio"
            rows={2}
            placeholder="Describe your digital experience..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-medium transition-colors"
        >
          {isSubmitting ? 'Saving profile...' : 'Continue to workspace'}
        </button>
      </form>
    </AuthShell>
  );
}
