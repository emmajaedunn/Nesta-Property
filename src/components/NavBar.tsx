import { useState } from 'react';

interface NavBarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function NavBar({ currentPage, onNavigate }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedCount] = useState(3);

  const navLinks = [
    { label: 'Buy', page: 'search-buy' },
    { label: 'Rent', page: 'search-rent' },
    { label: 'Developments', page: 'development' },
    { label: 'Commercial', page: 'search-commercial' },
    { label: 'Sell', page: 'sell' },
    { label: 'Find an Agent', page: 'agent-profile' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#D6D0C6]" style={{ boxShadow: '0 1px 12px rgba(26,45,32,0.07)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <div className="w-8 h-8 rounded-[8px] flex items-center justify-center" style={{ background: '#1A3D2B' }}>
              <span className="text-white text-xs font-bold tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>N</span>
            </div>
            <span className="text-lg font-semibold tracking-tight" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>
              NESTA <span className="font-light text-[#6B7B6E]">Property</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className="px-3 py-2 text-sm font-medium rounded-[6px] transition-colors"
                style={{
                  color: currentPage === link.page ? '#1A3D2B' : '#4A5D52',
                  background: currentPage === link.page ? '#EAE5DC' : 'transparent',
                }}
                onMouseEnter={e => { if (currentPage !== link.page) (e.currentTarget as HTMLElement).style.background = '#F5F1EB'; }}
                onMouseLeave={e => { if (currentPage !== link.page) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onNavigate('dashboard')}
              className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-[6px] transition-colors"
              style={{ color: '#4A5D52' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#F5F1EB'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Saved
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center" style={{ background: '#C4714A', color: 'white' }}>
                  {savedCount}
                </span>
              )}
            </button>
            <button className="px-3 py-2 text-sm font-medium rounded-[6px] transition-colors" style={{ color: '#4A5D52' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#F5F1EB'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              Sign in
            </button>
            <button
              onClick={() => onNavigate('sell')}
              className="px-4 py-2 text-sm font-semibold rounded-[8px] transition-all"
              style={{ background: '#1A3D2B', color: '#F5F1EB' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#244D37'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#1A3D2B'; }}
            >
              List your property
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-[6px]"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: '#1A3D2B' }}
            aria-label="Open menu"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D6D0C6] bg-white">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => { onNavigate(link.page); setMobileOpen(false); }}
                className="text-left px-3 py-2.5 text-sm font-medium rounded-[6px]"
                style={{ color: '#1A3D2B' }}
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-[#D6D0C6] mt-2 pt-2 flex flex-col gap-1">
              <button onClick={() => { onNavigate('dashboard'); setMobileOpen(false); }} className="text-left px-3 py-2.5 text-sm font-medium" style={{ color: '#4A5D52' }}>
                Saved Properties ({savedCount})
              </button>
              <button className="text-left px-3 py-2.5 text-sm font-medium" style={{ color: '#4A5D52' }}>Sign in</button>
              <button
                onClick={() => { onNavigate('sell'); setMobileOpen(false); }}
                className="mt-1 px-4 py-2.5 text-sm font-semibold rounded-[8px] text-center"
                style={{ background: '#1A3D2B', color: '#F5F1EB' }}
              >
                List your property
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
