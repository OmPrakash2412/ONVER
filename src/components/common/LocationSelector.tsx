'use client';

import React, { useMemo, useState } from 'react';
import {
  getAllCountries,
  getStatesForCountry,
  getCitiesForLocation,
  CountryOption,
} from '@/lib/location';

interface LocationSelectorProps {
  countryCode: string;
  stateName: string;
  city: string;
  locality?: string;
  postalCode?: string;
  showPostalAndLocality?: boolean;
  errors?: Record<string, string>;
  onChange: (next: {
    countryCode: string;
    countryName: string;
    stateName: string;
    stateCode: string;
    city: string;
    locality?: string;
    postalCode?: string;
    currencyCode: string;
    phoneCode: string;
    timezone: string;
  }) => void;
}

export function LocationSelector({
  countryCode,
  stateName,
  city,
  locality = '',
  postalCode = '',
  showPostalAndLocality = true,
  errors = {},
  onChange,
}: LocationSelectorProps) {
  const countries = useMemo(() => getAllCountries(), []);
  const [countrySearch, setCountrySearch] = useState('');

  const selectedCountry: CountryOption | undefined = useMemo(
    () => countries.find((c) => c.isoCode === countryCode),
    [countries, countryCode]
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) => c.name.toLowerCase().includes(q) || c.isoCode.toLowerCase() === q
    );
  }, [countries, countrySearch]);

  const states = useMemo(
    () => (countryCode ? getStatesForCountry(countryCode) : []),
    [countryCode]
  );

  const selectedState = useMemo(
    () => states.find((s) => s.name === stateName || s.isoCode === stateName),
    [states, stateName]
  );

  const citySuggestions = useMemo(
    () => (countryCode ? getCitiesForLocation(countryCode, selectedState?.isoCode) : []),
    [countryCode, selectedState]
  );

  const emit = (patch: Partial<{
    countryCode: string;
    countryName: string;
    stateName: string;
    stateCode: string;
    city: string;
    locality: string;
    postalCode: string;
    currencyCode: string;
    phoneCode: string;
    timezone: string;
  }>) => {
    onChange({
      countryCode,
      countryName: selectedCountry?.name || '',
      stateName,
      stateCode: selectedState?.isoCode || '',
      city,
      locality,
      postalCode,
      currencyCode: selectedCountry?.currency || 'USD',
      phoneCode: selectedCountry?.phonecode || '+',
      timezone: selectedCountry?.timezone || 'UTC',
      ...patch,
    });
  };

  return (
    <div className="space-y-3 text-xs">
      {/* Country Search & Select */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-medium text-[#111827] mb-1">Country *</label>
          <input
            type="text"
            placeholder="Search country..."
            value={countrySearch}
            onChange={(e) => setCountrySearch(e.target.value)}
            aria-label="Filter countries"
            className="w-full px-3 py-1.5 mb-1.5 rounded-lg border border-[#E7E2D8] bg-[#FAF7F2] text-[11px] focus:outline-none focus:border-[#D97706]"
          />
          <select
            value={countryCode}
            onChange={(e) => {
              const code = e.target.value;
              const c = countries.find((x) => x.isoCode === code);
              emit({
                countryCode: code,
                countryName: c?.name || '',
                stateName: '',
                stateCode: '',
                city: '',
                currencyCode: c?.currency || 'USD',
                phoneCode: c?.phonecode || '+',
                timezone: c?.timezone || 'UTC',
              });
            }}
            className={`w-full px-3 py-2 rounded-lg border bg-white text-[#111827] focus:outline-none focus:border-[#D97706] ${
              errors.country ? 'border-rose-400' : 'border-[#E7E2D8]'
            }`}
          >
            <option value="">Select country...</option>
            {filteredCountries.map((c) => (
              <option key={c.isoCode} value={c.isoCode}>
                {c.name} ({c.currency})
              </option>
            ))}
          </select>
          {errors.country && <p className="text-rose-600 text-[11px] mt-0.5">{errors.country}</p>}
        </div>

        {/* Dynamic State / Province / Region */}
        <div>
          <label className="block font-medium text-[#111827] mb-1">
            State / Province / Region {states.length > 0 ? '*' : '(Optional)'}
          </label>
          {states.length > 0 ? (
            <select
              value={selectedState?.name || stateName}
              onChange={(e) => {
                const name = e.target.value;
                const st = states.find((s) => s.name === name);
                emit({ stateName: name, stateCode: st?.isoCode || '', city: '' });
              }}
              className={`w-full px-3 py-2 rounded-lg border bg-white text-[#111827] focus:outline-none focus:border-[#D97706] mt-[30px] sm:mt-[30px] ${
                errors.state ? 'border-rose-400' : 'border-[#E7E2D8]'
              }`}
            >
              <option value="">Select state / region...</option>
              {states.map((s) => (
                <option key={s.isoCode} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              placeholder={countryCode ? 'Region / Province (if applicable)' : 'Select a country first'}
              value={stateName}
              disabled={!countryCode}
              onChange={(e) => emit({ stateName: e.target.value, stateCode: '' })}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] disabled:bg-slate-100 mt-[30px] sm:mt-[30px]"
            />
          )}
          {errors.state && <p className="text-rose-600 text-[11px] mt-0.5">{errors.state}</p>}
        </div>
      </div>

      {/* City + Locality + Postal Code */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-medium text-[#111827] mb-1">City / Town *</label>
          <input
            type="text"
            list="onver-city-suggestions"
            placeholder="Enter city or town"
            value={city}
            onChange={(e) => emit({ city: e.target.value })}
            className={`w-full px-3 py-2 rounded-lg border bg-white text-[#111827] focus:outline-none focus:border-[#D97706] ${
              errors.city ? 'border-rose-400' : 'border-[#E7E2D8]'
            }`}
          />
          <datalist id="onver-city-suggestions">
            {citySuggestions.map((ct, i) => (
              <option key={`${ct.name}-${i}`} value={ct.name} />
            ))}
          </datalist>
          {errors.city && <p className="text-rose-600 text-[11px] mt-0.5">{errors.city}</p>}
        </div>

        {showPostalAndLocality && (
          <>
            <div>
              <label className="block font-medium text-[#111827] mb-1">Locality / Street (Optional)</label>
              <input
                type="text"
                placeholder="Neighborhood or street address"
                value={locality}
                onChange={(e) => emit({ locality: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] bg-white text-[#111827] focus:outline-none focus:border-[#D97706]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#111827] mb-1">Postal / ZIP Code</label>
              <input
                type="text"
                placeholder="Postal or ZIP code"
                value={postalCode}
                onChange={(e) => emit({ postalCode: e.target.value })}
                className={`w-full px-3 py-2 rounded-lg border bg-white text-[#111827] focus:outline-none focus:border-[#D97706] ${
                  errors.pincode ? 'border-rose-400' : 'border-[#E7E2D8]'
                }`}
              />
              {errors.pincode && <p className="text-rose-600 text-[11px] mt-0.5">{errors.pincode}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
