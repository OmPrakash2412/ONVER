'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, MapPin, Store, ArrowRight, X, Globe } from 'lucide-react';
import { dataStore } from '@/lib/data-store';
import { Business, BusinessCategory } from '@/types';
import { getAllCountries, getStatesForCountry } from '@/lib/location';
import { SafeImage } from '@/components/media/SafeImage';

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialCountry = searchParams.get('country') || '';
  const initialState = searchParams.get('state') || '';

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCountryCode, setSelectedCountryCode] = useState(initialCountry);
  const [selectedState, setSelectedState] = useState(initialState);
  const [cityFilter, setCityFilter] = useState('');

  const countries = useMemo(() => getAllCountries(), []);
  const states = useMemo(
    () => (selectedCountryCode ? getStatesForCountry(selectedCountryCode) : []),
    [selectedCountryCode]
  );

  useEffect(() => {
    setBusinesses(dataStore.getApprovedBusinesses());
    setCategories(dataStore.getCategories());
  }, []);

  const filteredBusinesses = businesses.filter((biz) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      biz.name.toLowerCase().includes(q) ||
      biz.description.toLowerCase().includes(q) ||
      biz.tagline.toLowerCase().includes(q) ||
      biz.city.toLowerCase().includes(q) ||
      (biz.countryName || '').toLowerCase().includes(q) ||
      biz.category.toLowerCase().includes(q);

    const matchesCategory =
      !selectedCategory ||
      biz.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesCountry =
      !selectedCountryCode ||
      (biz.countryCode || '').toUpperCase() === selectedCountryCode.toUpperCase();

    const matchesState =
      !selectedState ||
      (biz.state || '').toLowerCase() === selectedState.toLowerCase();

    const matchesCity =
      !cityFilter.trim() ||
      biz.city.toLowerCase().includes(cityFilter.trim().toLowerCase());

    return matchesSearch && matchesCategory && matchesCountry && matchesState && matchesCity;
  });

  const hasFilters = Boolean(
    searchQuery || selectedCategory || selectedCountryCode || selectedState || cityFilter
  );

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-[#D97706]">
            <Globe className="w-3.5 h-3.5" />
            <span>Global Business Discovery Network</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Explore Businesses Worldwide
          </h1>
          <p className="text-[#64748B] text-sm sm:text-base max-w-2xl">
            Discover verified independent businesses, makers, hospitality stays, and local service providers across countries and cities.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E7E2D8] shadow-soft space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search business, product, or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Country Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedCountryCode}
                onChange={(e) => {
                  setSelectedCountryCode(e.target.value);
                  setSelectedState('');
                }}
                aria-label="Filter by country"
                className="w-full px-3 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2] text-[#1E293B]"
              >
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c.isoCode} value={c.isoCode}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Dynamic State/Region Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                disabled={!selectedCountryCode || states.length === 0}
                aria-label="Filter by state or region"
                className="w-full px-3 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2] text-[#1E293B] disabled:opacity-60"
              >
                <option value="">
                  {selectedCountryCode
                    ? states.length > 0
                      ? 'All States / Regions'
                      : 'No regions for country'
                    : 'Select country first'}
                </option>
                {states.map((st) => (
                  <option key={st.isoCode} value={st.name}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="City..."
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                aria-label="Filter by city"
                className="w-full px-3 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2]"
              />
            </div>
          </div>

          {/* Category Pills & Reset */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <button
                type="button"
                onClick={() => setSelectedCategory('')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                  !selectedCategory
                    ? 'bg-[#1E293B] text-white font-semibold'
                    : 'bg-slate-100 text-[#64748B] hover:bg-slate-200'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-[#1E293B] text-white font-semibold'
                      : 'bg-slate-100 text-[#64748B] hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setSelectedCountryCode('');
                  setSelectedState('');
                  setCityFilter('');
                }}
                className="text-xs font-semibold text-[#D97706] hover:underline whitespace-nowrap"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {filteredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((biz) => (
              <Link
                key={biz.id}
                href={`/b/${biz.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:border-amber-300 hover:shadow-card transition-all flex flex-col"
              >
                <div className="h-44 bg-slate-100 relative overflow-hidden">
                  <SafeImage
                    src={biz.coverUrl || biz.images[0]}
                    alt={biz.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    fallbackLabel={biz.name}
                  />
                  {biz.countryName && (
                    <span className="absolute top-3 right-3 bg-white/95 text-[11px] font-semibold text-[#1E293B] px-2.5 py-0.5 rounded shadow-sm">
                      {biz.countryName}
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                      {biz.category}
                    </span>
                    <h3 className="text-base font-bold text-[#1E293B] mt-1">{biz.name}</h3>
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{biz.tagline}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {biz.city}{biz.state ? `, ${biz.state}` : ''}
                    </span>
                    <span className="font-semibold text-[#D97706] inline-flex items-center gap-1">
                      Visit <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#E7E2D8] p-12 text-center space-y-3">
            <Store className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-semibold text-[#1E293B]">No businesses found</h3>
            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              {businesses.length === 0
                ? 'Be the first business to establish your digital storefront on ONVER.'
                : 'Try adjusting your country, state, city, or category filters.'}
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-semibold hover:bg-[#B45309]"
            >
              <span>Register Your Business</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#64748B]">Loading directory...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
