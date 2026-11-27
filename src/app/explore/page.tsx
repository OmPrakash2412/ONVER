'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  MapPin,
  Filter,
  Store,
  ChevronRight,
  Sparkles,
  ArrowRight,
  X,
} from 'lucide-react';
import { dataStore } from '@/lib/data-store';
import { Business, BusinessCategory } from '@/types';

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialState = searchParams.get('state') || '';

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedState, setSelectedState] = useState(initialState);

  useEffect(() => {
    setBusinesses(dataStore.getApprovedBusinesses());
    setCategories(dataStore.getCategories());
  }, []);

  const states = ['All States', 'Assam', 'Meghalaya', 'Sikkim', 'Nagaland', 'Arunachal Pradesh', 'Manipur', 'Mizoram', 'Tripura'];

  const filteredBusinesses = businesses.filter((biz) => {
    const matchesSearch =
      searchQuery === '' ||
      biz.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biz.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biz.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biz.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biz.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory ||
      selectedCategory === 'All' ||
      biz.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesState =
      !selectedState ||
      selectedState === 'All States' ||
      biz.state.toLowerCase() === selectedState.toLowerCase();

    return matchesSearch && matchesCategory && matchesState;
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-[#D97706]">
            <span>North-East Regional Discovery Network</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Explore Local Businesses
          </h1>
          <p className="text-[#64748B] text-sm sm:text-base max-w-2xl">
            Browse verified handloom cooperatives, organic tea gardens, homestays, and artisan craft studios with live digital storefronts.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E7E2D8] shadow-soft space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by business name, craft, product or town..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* State Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706] bg-[#FAF7F2] text-[#1E293B]"
              >
                {states.map((st) => (
                  <option key={st} value={st === 'All States' ? '' : st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div className="md:col-span-3 flex items-center justify-end">
              {(searchQuery || selectedCategory || selectedState) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('');
                    setSelectedState('');
                  }}
                  className="text-xs font-semibold text-[#D97706] hover:underline"
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs">
            <button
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
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#64748B]">
          <span>
            Showing <strong className="text-[#1E293B]">{filteredBusinesses.length}</strong> verified businesses
          </span>
        </div>

        {/* Grid of Businesses */}
        {filteredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((biz) => (
              <Link
                key={biz.id}
                href={`/b/${biz.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:shadow-card hover:border-amber-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Cover */}
                  <div className="h-44 bg-slate-100 relative overflow-hidden">
                    <img
                      src={biz.coverUrl || biz.images[0]}
                      alt={biz.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-[#1E293B]/90 backdrop-blur-sm text-[11px] font-semibold text-white px-2.5 py-1 rounded shadow-sm">
                      {biz.category}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-[#1E293B] px-2 py-0.5 rounded shadow-sm">
                      {biz.state}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="font-bold text-[#1E293B] text-base group-hover:text-[#D97706] transition-colors">
                      {biz.name}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                      {biz.tagline || biz.description}
                    </p>

                    <div className="pt-2 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{biz.city}, {biz.state}</span>
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Verified Digital Storefront
                  </span>
                  <span className="font-semibold text-[#D97706] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Visit Page <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center border border-[#E7E2D8] space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-[#D97706] mx-auto flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#1E293B]">No businesses found</h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto">
              We couldn’t find any businesses matching your search. Try resetting filters or searching for another location.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('');
                setSelectedState('');
              }}
              className="px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500 text-sm">Loading business directory...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
