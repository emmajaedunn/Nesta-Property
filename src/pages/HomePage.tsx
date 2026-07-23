import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties, agents, developments, popularLocations, propertyTypes } from '../data/mockData';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onViewProperty: (id: string) => void;
}

const searchTabs = ['Buy', 'Rent', 'Developments', 'Commercial'];

export default function HomePage({ onNavigate, onViewProperty }: HomePageProps) {
  const [activeTab, setActiveTab] = useState('Buy');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredProperties = properties.filter(p => !p.isRental).slice(0, 4);
  const rentalProperties = properties.filter(p => p.isRental).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative" style={{ minHeight: '620px' }}>
        <div className="absolute inset-0 bg-[#1A2820]">
          <img
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1600&h=900&fit=crop&auto=format"
            alt="Luxury Cape Town home"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(26,40,32,0.5) 0%, rgba(26,40,32,0.7) 60%, rgba(245,241,235,1) 100%)' }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-0">
          {/* Headline */}
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-widest mb-3 font-medium" style={{ color: '#C4714A' }}>
              South Africa's Premium Property Marketplace
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Find your place<br />
              <em className="not-italic" style={{ color: '#B89B5A' }}>in South Africa</em>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Over 24 000 properties across every province — from Cape Town's Atlantic Seaboard to Joburg's leafy suburbs.
            </p>
          </div>

          {/* Search card */}
          <div className="bg-white rounded-[12px] overflow-hidden" style={{ boxShadow: '0 8px 40px rgba(26,40,32,0.18)' }}>
            {/* Tabs */}
            <div className="flex border-b border-[#EAE5DC]">
              {searchTabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 py-3.5 text-sm font-medium transition-colors"
                  style={{
                    color: activeTab === tab ? '#1A3D2B' : '#6B7B6E',
                    borderBottom: activeTab === tab ? '2px solid #1A3D2B' : '2px solid transparent',
                    background: activeTab === tab ? '#F5F1EB' : 'white',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search fields */}
            <div className="p-5">
              <div className="flex flex-col md:flex-row gap-3 mb-3">
                <div className="flex-1 relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#9B9389' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search suburb, city, estate or reference..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-[8px] text-sm outline-none border transition-colors"
                    style={{ border: '1px solid #D6D0C6', color: '#1A2820' }}
                    onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = '#1A3D2B'; }}
                    onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = '#D6D0C6'; }}
                  />
                </div>
                <select
                  className="md:w-48 px-3 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6', color: '#4A5D52', background: 'white' }}
                >
                  <option value="">Property type</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Townhouse</option>
                  <option>Vacant land</option>
                  <option>Farm</option>
                </select>
              </div>

              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex gap-2 flex-1">
                  <input type="text" placeholder="Min price" className="flex-1 px-3 py-2.5 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  <input type="text" placeholder="Max price" className="flex-1 px-3 py-2.5 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  <select className="w-28 px-3 py-2.5 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                    <option>Any beds</option>
                    <option>1+</option>
                    <option>2+</option>
                    <option>3+</option>
                    <option>4+</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button className="px-4 py-2.5 rounded-[8px] text-sm font-medium border transition-colors" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                    + Filters
                  </button>
                  <button className="px-4 py-2.5 rounded-[8px] text-sm font-medium border transition-colors" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                    🗺 Map
                  </button>
                  <button
                    onClick={() => onNavigate(activeTab === 'Rent' ? 'search-rent' : 'search-buy')}
                    className="flex-1 md:flex-none px-6 py-2.5 rounded-[8px] text-sm font-semibold text-white transition-colors"
                    style={{ background: '#1A3D2B' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#244D37'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#1A3D2B'; }}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick locations */}
          <div className="flex flex-wrap gap-2 justify-center mt-5 pb-12">
            {['Cape Town', 'Johannesburg', 'Pretoria', 'Durban', 'Stellenbosch', 'Umhlanga', 'Garden Route'].map(loc => (
              <button
                key={loc}
                onClick={() => onNavigate('search-buy')}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.2)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.25)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.15)'; }}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-white border-b border-[#D6D0C6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-[#EAE5DC]">
            {[
              { label: 'Properties for sale', value: '18 420' },
              { label: 'Rentals available', value: '6 830' },
              { label: 'New developments', value: '342' },
              { label: 'Active agents', value: '4 100+' },
            ].map(stat => (
              <div key={stat.label} className="text-center pl-6 first:pl-0">
                <p className="text-2xl font-bold mb-0.5" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{stat.value}</p>
                <p className="text-xs" style={{ color: '#6B7B6E' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: '#C4714A' }}>Handpicked for you</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Featured Properties</h2>
          </div>
          <button onClick={() => onNavigate('search-buy')} className="text-sm font-medium flex items-center gap-1 transition-colors" style={{ color: '#1A3D2B' }}>
            View all <span>→</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProperties.map(p => (
            <PropertyCard key={p.id} property={p} onView={onViewProperty} />
          ))}
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-14" style={{ background: '#EAE5DC' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest font-medium mb-2" style={{ color: '#C4714A' }}>Browse by area</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Popular Locations</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {popularLocations.map(loc => (
              <button
                key={loc.slug}
                onClick={() => onNavigate('search-buy')}
                className="group relative rounded-[10px] overflow-hidden bg-[#1A2820]"
                style={{ aspectRatio: '3/4' }}
              >
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-3">
                  <p className="text-white font-semibold text-sm">{loc.name}</p>
                  <p className="text-white/70 text-xs">{loc.count.toLocaleString()} listings</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-widest font-medium mb-2" style={{ color: '#C4714A' }}>What are you looking for?</p>
          <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Browse by Property Type</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {propertyTypes.map(type => (
            <button
              key={type.slug}
              onClick={() => onNavigate('search-buy')}
              className="flex flex-col items-center gap-2 p-4 rounded-[10px] bg-white border border-[#D6D0C6] hover:border-[#8FA897] hover:bg-[#F5F1EB] transition-all group"
            >
              <span className="text-2xl">{type.icon}</span>
              <p className="text-xs font-medium text-center" style={{ color: '#1A2820' }}>{type.label}</p>
              <p className="text-xs" style={{ color: '#9B9389' }}>{type.count.toLocaleString()}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Rentals */}
      <section className="py-14" style={{ background: '#1A3D2B' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: '#B89B5A' }}>Available now</p>
              <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Properties to Rent</h2>
            </div>
            <button onClick={() => onNavigate('search-rent')} className="text-sm font-medium flex items-center gap-1" style={{ color: '#8FA897' }}>
              View all rentals <span>→</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {rentalProperties.map(p => (
              <PropertyCard key={p.id} property={p} onView={onViewProperty} />
            ))}
          </div>
        </div>
      </section>

      {/* Developments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: '#C4714A' }}>New to market</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>New Developments</h2>
          </div>
          <button onClick={() => onNavigate('development')} className="text-sm font-medium" style={{ color: '#1A3D2B' }}>View all →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {developments.map(dev => (
            <button
              key={dev.id}
              onClick={() => onNavigate('development')}
              className="group relative rounded-[12px] overflow-hidden bg-[#1A2820] text-left"
              style={{ minHeight: '320px' }}
            >
              <img
                src={dev.images[0]}
                alt={dev.name}
                className="w-full h-full object-cover absolute inset-0 opacity-60 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,40,32,0.9) 0%, transparent 60%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-[4px] mb-2" style={{ background: '#C4714A', color: 'white' }}>
                  {dev.status === 'selling' ? 'Now Selling' : dev.status === 'under-construction' ? 'Under Construction' : dev.status}
                </span>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{dev.name}</h3>
                <p className="text-sm mb-2" style={{ color: '#C8D9CE' }}>{dev.location}</p>
                <div className="flex gap-4 text-sm text-white/70">
                  <span>From R {(dev.priceFrom / 1000000).toFixed(1)}m</span>
                  <span>{dev.availableUnits} units available</span>
                  <span>Est. {dev.completionDate}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Home Valuation CTA */}
      <section className="py-14" style={{ background: '#EAE5DC' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest font-medium mb-3" style={{ color: '#C4714A' }}>Know your home's worth</p>
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
                Get a Free<br />Home Valuation
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: '#4A5D52' }}>
                Our intelligent valuation tool uses recent sale data, location analytics and market trends to give you an accurate estimate in minutes.
              </p>
              <button
                onClick={() => onNavigate('sell')}
                className="px-6 py-3 rounded-[8px] font-semibold text-sm transition-colors"
                style={{ background: '#1A3D2B', color: 'white' }}
              >
                Value my property
              </button>
            </div>
            <div className="relative rounded-[12px] overflow-hidden" style={{ height: '320px' }}>
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&h=500&fit=crop&auto=format"
                alt="Beautiful South African home"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Agents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: '#C4714A' }}>Expert local knowledge</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Featured Agents</h2>
          </div>
          <button onClick={() => onNavigate('agent-profile')} className="text-sm font-medium" style={{ color: '#1A3D2B' }}>Find an agent →</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {agents.map(agent => (
            <button
              key={agent.id}
              onClick={() => onNavigate('agent-profile')}
              className="bg-white rounded-[10px] p-5 border border-[#D6D0C6] hover:border-[#8FA897] hover:-translate-y-0.5 transition-all text-left"
              style={{ boxShadow: '0 1px 6px rgba(26,45,32,0.05)' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <img src={agent.photo} alt={agent.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>{agent.name}</p>
                  <p className="text-xs" style={{ color: '#9B9389' }}>{agent.agencyName}</p>
                </div>
              </div>
              <div className="flex gap-2 text-xs mb-3">
                <span className="flex items-center gap-0.5" style={{ color: '#B89B5A' }}>
                  ★ {agent.rating}
                </span>
                <span style={{ color: '#9B9389' }}>({agent.reviewCount} reviews)</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {agent.areas.slice(0, 2).map(a => (
                  <span key={a} className="px-2 py-0.5 text-xs rounded-full" style={{ background: '#EAE5DC', color: '#4A5D52' }}>{a}</span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bond Calculator Teaser */}
      <section className="py-14" style={{ background: '#1A3D2B' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-widest font-medium mb-3" style={{ color: '#B89B5A' }}>Plan your purchase</p>
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            How much can you afford?
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Use our bond calculator, affordability checker and transfer cost estimator to plan your property purchase with confidence.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Bond Calculator', 'Affordability Check', 'Transfer Costs', 'Transfer Duty'].map(tool => (
              <button
                key={tool}
                onClick={() => onNavigate('calculator')}
                className="px-5 py-2.5 rounded-[8px] text-sm font-medium transition-all"
                style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.2)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)'; }}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-widest font-medium mb-2" style={{ color: '#C4714A' }}>Knowledge base</p>
          <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Property Guides</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: 'The Complete Buyers Guide', tag: 'Buying', color: '#1A3D2B', img: 'photo-1560472354-b33ff0c44a43' },
            { title: 'Selling Your Home for the Best Price', tag: 'Selling', color: '#C4714A', img: 'photo-1582407947304-fd86f028f716' },
            { title: 'Renter\'s Rights in South Africa', tag: 'Renting', color: '#2C5F8A', img: 'photo-1502672260266-1c1ef2d93688' },
            { title: 'Landlord\'s Guide to Rental Income', tag: 'Landlords', color: '#6B4C2A', img: 'photo-1554995207-c18c203602cb' },
          ].map(guide => (
            <div key={guide.title} className="bg-white rounded-[10px] overflow-hidden border border-[#D6D0C6] hover:border-[#8FA897] transition-all group cursor-pointer">
              <div className="relative overflow-hidden bg-[#EAE5DC]" style={{ height: '160px' }}>
                <img
                  src={`https://images.unsplash.com/${guide.img}?w=500&h=300&fit=crop&auto=format`}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium rounded-[4px] text-white" style={{ background: guide.color }}>
                  {guide.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm leading-snug mb-2" style={{ color: '#1A2820' }}>{guide.title}</h3>
                <span className="text-xs font-medium" style={{ color: '#1A3D2B' }}>Read guide →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14" style={{ background: '#EAE5DC' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest font-medium mb-2" style={{ color: '#C4714A' }}>What our clients say</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Trusted by South Africans</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { text: "NESTA made finding our family home in Bryanston so much easier. The search tools are excellent and our agent Naledi was incredibly helpful throughout.", name: "Thabo & Lerato Sithole", location: "Johannesburg", rating: 5 },
              { text: "I sold my Cape Town apartment in under three weeks. The listing process was simple and the exposure was fantastic. Highly recommend.", name: "Sarah van Wyk", location: "Cape Town", rating: 5 },
              { text: "As a first-time renter, the affordability tools really helped me understand what I could afford. Found my perfect flat in Umhlanga within days.", name: "Ayanda Gumede", location: "Durban", rating: 5 },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-[10px] p-6 border border-[#D6D0C6]">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} style={{ color: '#B89B5A' }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#4A5D52' }}>"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: '#9B9389' }}>{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alert signup */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
        <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
          Never miss a listing
        </h2>
        <p className="mb-8" style={{ color: '#6B7B6E' }}>
          Set up a property alert and we'll email you the moment a matching property is listed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3 rounded-[8px] text-sm border outline-none"
            style={{ border: '1px solid #D6D0C6' }}
          />
          <button className="px-6 py-3 rounded-[8px] text-sm font-semibold text-white transition-colors" style={{ background: '#1A3D2B' }}>
            Create alert
          </button>
        </div>
      </section>
    </div>
  );
}
