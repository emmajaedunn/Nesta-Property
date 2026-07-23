import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/mockData';

interface SearchPageProps {
  mode: 'buy' | 'rent' | 'commercial';
  onNavigate: (page: string) => void;
  onViewProperty: (id: string) => void;
}

const sortOptions = ['Most relevant', 'Newest', 'Price: Low to High', 'Price: High to Low'];
const filterChips = ['Pool', 'Solar power', 'Pet-friendly', 'Fibre', 'Security estate', 'Garden', 'Furnished', 'New listing'];

export default function SearchPage({ mode, onViewProperty }: SearchPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMap, setShowMap] = useState(false);
  const [sortBy, setSortBy] = useState('Most relevant');
  const [activeChips, setActiveChips] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [bedrooms, setBedrooms] = useState('Any');
  const [location, setLocation] = useState('');

  const filtered = properties.filter(p => {
    if (mode === 'rent') return p.isRental;
    if (mode === 'buy') return !p.isRental && p.listingType !== 'commercial';
    return p.listingType === 'commercial';
  });

  const toggleChip = (chip: string) => {
    setActiveChips(prev => prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]);
  };

  const modeLabel = mode === 'buy' ? 'Buy' : mode === 'rent' ? 'Rent' : 'Commercial';
  const locationLabel = mode === 'buy' ? 'South Africa' : mode === 'rent' ? 'South Africa' : 'Commercial Properties';

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      {/* Search header */}
      <div className="bg-white border-b border-[#D6D0C6] sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          {/* Location + search bar */}
          <div className="flex gap-2 mb-3">
            <div className="flex-1 flex gap-2">
              <div className="relative flex-1 max-w-sm">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#9B9389' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder={`Search ${locationLabel}...`}
                  className="w-full pl-9 pr-3 py-2 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6' }}
                  onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = '#1A3D2B'; }}
                  onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = '#D6D0C6'; }}
                />
              </div>
              <select className="px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                <option>All types</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Townhouse</option>
                <option>Land</option>
              </select>
              <input placeholder="Min R" className="w-24 px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} value={priceMin} onChange={e => setPriceMin(e.target.value)} />
              <input placeholder="Max R" className="w-24 px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} value={priceMax} onChange={e => setPriceMax(e.target.value)} />
              <select className="w-28 px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }} value={bedrooms} onChange={e => setBedrooms(e.target.value)}>
                <option>Any beds</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
              </select>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 rounded-[8px] text-sm font-medium border transition-colors flex items-center gap-1.5"
              style={{ border: '1px solid #D6D0C6', color: showFilters ? '#1A3D2B' : '#4A5D52', background: showFilters ? '#EAE5DC' : 'white' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
              Filters {activeChips.length > 0 && <span className="bg-[#1A3D2B] text-white rounded-full w-4 h-4 text-xs flex items-center justify-center">{activeChips.length}</span>}
            </button>
            <button
              onClick={() => setShowMap(!showMap)}
              className="px-4 py-2 rounded-[8px] text-sm font-medium border transition-colors flex items-center gap-1.5"
              style={{ border: '1px solid #D6D0C6', color: showMap ? '#1A3D2B' : '#4A5D52', background: showMap ? '#EAE5DC' : 'white' }}
            >
              🗺 {showMap ? 'List view' : 'Map view'}
            </button>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2">
            {filterChips.map(chip => (
              <button
                key={chip}
                onClick={() => toggleChip(chip)}
                className="px-3 py-1 rounded-full text-xs font-medium border transition-all"
                style={{
                  border: activeChips.includes(chip) ? '1px solid #1A3D2B' : '1px solid #D6D0C6',
                  background: activeChips.includes(chip) ? '#1A3D2B' : 'white',
                  color: activeChips.includes(chip) ? 'white' : '#4A5D52',
                }}
              >
                {activeChips.includes(chip) && '✓ '}{chip}
              </button>
            ))}
            {activeChips.length > 0 && (
              <button onClick={() => setActiveChips([])} className="px-3 py-1 rounded-full text-xs font-medium" style={{ color: '#C4714A' }}>
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Advanced filters panel */}
        {showFilters && (
          <div className="border-t border-[#EAE5DC] bg-[#F9F6F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Bathrooms</label>
                  <select className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white' }}>
                    <option>Any</option><option>1+</option><option>2+</option><option>3+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Parking</label>
                  <select className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white' }}>
                    <option>Any</option><option>1+</option><option>2+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Floor size (m²)</label>
                  <input placeholder="Min m²" className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Erf size (m²)</label>
                  <input placeholder="Min m²" className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Ownership</label>
                  <select className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white' }}>
                    <option>Any</option><option>Freehold</option><option>Sectional title</option><option>Share block</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#6B7B6E' }}>Listed within</label>
                  <select className="w-full px-3 py-2 rounded-[6px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white' }}>
                    <option>Any time</option><option>Last 24h</option><option>Last week</option><option>Last month</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Pool', 'Garden', 'Solar power', 'Fibre', 'Borehole', 'Generator', 'Staff quarters', 'Wheelchair access', 'Retirement living'].map(feat => (
                  <label key={feat} className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" className="rounded" style={{ accentColor: '#1A3D2B' }} />
                    <span className="text-xs" style={{ color: '#4A5D52' }}>{feat}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>Apply filters</button>
                <button onClick={() => setShowFilters(false)} className="px-5 py-2 rounded-[8px] text-sm font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Results header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-lg font-semibold" style={{ color: '#1A2820' }}>
              Properties for {modeLabel === 'Buy' ? 'Sale' : modeLabel} in South Africa
            </h1>
            <p className="text-sm" style={{ color: '#6B7B6E' }}>
              {filtered.length} properties found
              {activeChips.length > 0 && ` · ${activeChips.length} filter${activeChips.length > 1 ? 's' : ''} applied`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className="p-2 rounded-[6px] transition-colors"
                style={{ background: viewMode === 'grid' ? '#EAE5DC' : 'transparent', color: viewMode === 'grid' ? '#1A3D2B' : '#9B9389' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className="p-2 rounded-[6px] transition-colors"
                style={{ background: viewMode === 'list' ? '#EAE5DC' : 'transparent', color: viewMode === 'list' ? '#1A3D2B' : '#9B9389' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 000 2h14a1 1 0 100-2H3zm0 4a1 1 0 000 2h14a1 1 0 100-2H3zm0 4a1 1 0 000 2h14a1 1 0 100-2H3z" clipRule="evenodd" /></svg>
              </button>
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-[8px] text-sm border outline-none"
              style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}
            >
              {sortOptions.map(o => <option key={o}>{o}</option>)}
            </select>
            <button className="px-4 py-2 rounded-[8px] text-sm font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52', background: 'white' }}>
              🔔 Save search
            </button>
          </div>
        </div>

        {/* Map + results split */}
        {showMap ? (
          <div className="flex gap-5">
            {/* List side */}
            <div className="w-96 flex-shrink-0 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
              <div className="flex flex-col gap-4">
                {filtered.map(p => (
                  <PropertyCard key={p.id} property={p} onView={onViewProperty} layout="list" />
                ))}
              </div>
            </div>
            {/* Map side */}
            <div className="flex-1 rounded-[12px] overflow-hidden relative bg-[#C8D9CE]" style={{ minHeight: '600px' }}>
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop&auto=format"
                alt="Map view"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-[10px] px-6 py-4 text-center" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
                  <p className="font-semibold mb-1" style={{ color: '#1A3D2B' }}>Interactive Map</p>
                  <p className="text-sm" style={{ color: '#6B7B6E' }}>Showing {filtered.length} properties in this area</p>
                  <div className="flex gap-2 mt-3 justify-center">
                    {filtered.slice(0, 3).map(p => (
                      <button
                        key={p.id}
                        onClick={() => onViewProperty(p.id)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                        style={{ background: '#1A3D2B' }}
                      >
                        {p.priceDisplay}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              {/* Price markers */}
              {[
                { x: '20%', y: '30%', price: 'R 3.95m', id: 'p2' },
                { x: '45%', y: '50%', price: 'R 18.5m', id: 'p1' },
                { x: '70%', y: '35%', price: 'R 9.2m', id: 'p8' },
              ].map(marker => (
                <button
                  key={marker.id}
                  onClick={() => onViewProperty(marker.id)}
                  className="absolute px-2.5 py-1 rounded-full text-xs font-semibold text-white transition-transform hover:scale-110"
                  style={{ left: marker.x, top: marker.y, background: '#1A3D2B', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                >
                  {marker.price}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
              {filtered.map(p => (
                <PropertyCard key={p.id} property={p} onView={onViewProperty} layout={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-10">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  className="w-9 h-9 rounded-[6px] text-sm font-medium transition-colors"
                  style={{
                    background: n === 1 ? '#1A3D2B' : 'white',
                    color: n === 1 ? 'white' : '#4A5D52',
                    border: n !== 1 ? '1px solid #D6D0C6' : 'none',
                  }}
                >
                  {n}
                </button>
              ))}
              <button className="w-9 h-9 rounded-[6px] text-sm font-medium bg-white border border-[#D6D0C6]" style={{ color: '#4A5D52' }}>→</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
