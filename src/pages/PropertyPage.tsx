import { useState } from 'react';
import { properties, agents } from '../data/mockData';
import PropertyCard from '../components/PropertyCard';

interface PropertyPageProps {
  propertyId: string;
  onNavigate: (page: string) => void;
  onViewProperty: (id: string) => void;
}

export default function PropertyPage({ propertyId, onNavigate, onViewProperty }: PropertyPageProps) {
  const property = properties.find(p => p.id === propertyId) ?? properties[0];
  const agent = agents.find(a => a.id === property.agentId) ?? agents[0];
  const [activeImg, setActiveImg] = useState(0);
  const [showViewing, setShowViewing] = useState(false);
  const [viewingSubmitted, setViewingSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [activeCalc, setActiveCalc] = useState<'bond' | 'afford' | 'transfer'>('bond');
  const [loanAmount, setLoanAmount] = useState(String(Math.round(property.price * 0.8)));
  const [interestRate, setInterestRate] = useState('11.25');
  const [loanTerm, setLoanTerm] = useState('20');

  const similar = properties.filter(p => p.id !== property.id && p.type === property.type).slice(0, 3);

  const monthlyRepayment = () => {
    const P = parseFloat(loanAmount) || 0;
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(loanTerm) * 12;
    if (!P || !r || !n) return 0;
    return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  const formatR = (n: number) => `R ${n.toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;

  return (
    <div style={{ background: '#F5F1EB' }}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-2">
        <nav className="flex items-center gap-2 text-xs" style={{ color: '#9B9389' }}>
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('search-buy')} className="hover:underline">{property.isRental ? 'Rent' : 'Buy'}</button>
          <span>/</span>
          <button onClick={() => onNavigate('search-buy')} className="hover:underline">{property.city}</button>
          <span>/</span>
          <span style={{ color: '#4A5D52' }}>{property.suburb}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <div className="rounded-[12px] overflow-hidden mb-4 bg-[#1A2820]" style={{ height: '440px' }}>
              <img
                src={property.images[activeImg]}
                alt={`${property.title} — image ${activeImg + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2 mb-6">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className="rounded-[8px] overflow-hidden flex-shrink-0 transition-all"
                  style={{ width: '80px', height: '56px', border: i === activeImg ? '2px solid #1A3D2B' : '2px solid transparent' }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              {property.images.length > 1 && (
                <div className="flex gap-2 ml-1">
                  <button className="px-3 py-2 rounded-[8px] text-xs font-medium border" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                    🎥 Video tour
                  </button>
                  <button className="px-3 py-2 rounded-[8px] text-xs font-medium border" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                    🥽 Virtual tour
                  </button>
                </div>
              )}
            </div>

            {/* Headline */}
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <p className="text-3xl font-bold mb-1" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{property.priceDisplay}</p>
                <h1 className="text-xl font-semibold mb-1" style={{ color: '#1A2820' }}>{property.title}</h1>
                <p className="text-sm flex items-center gap-1" style={{ color: '#6B7B6E' }}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  {property.address}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => setSaved(!saved)}
                  className="p-2.5 rounded-[8px] border transition-all"
                  style={{ border: '1px solid #D6D0C6', background: 'white', color: saved ? '#C4714A' : '#6B7B6E' }}
                >
                  <svg className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
                <button className="p-2.5 rounded-[8px] border" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#6B7B6E' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                </button>
                <button className="p-2.5 rounded-[8px] border" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#6B7B6E' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                </button>
              </div>
            </div>

            {/* Ref + badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-2 py-1 text-xs rounded-[4px]" style={{ background: '#EAE5DC', color: '#6B7B6E' }}>Ref: {property.refNumber}</span>
              {property.isVerified && (
                <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-[4px]" style={{ background: '#EAE5DC', color: '#1A3D2B' }}>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Verified listing
                </span>
              )}
              {property.hasSolar && <span className="px-2 py-1 text-xs rounded-[4px]" style={{ background: '#FEF3C7', color: '#92400E' }}>☀ Solar power</span>}
              {property.hasFibre && <span className="px-2 py-1 text-xs rounded-[4px]" style={{ background: '#DBEAFE', color: '#1E40AF' }}>⚡ Fibre</span>}
              {property.petFriendly && <span className="px-2 py-1 text-xs rounded-[4px]" style={{ background: '#FCE7F3', color: '#9D174D' }}>🐾 Pet-friendly</span>}
            </div>

            {/* Key facts */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Property details</h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                {[
                  { icon: '🛏', label: 'Bedrooms', value: property.bedrooms },
                  { icon: '🚿', label: 'Bathrooms', value: property.bathrooms },
                  { icon: '🚗', label: 'Garages', value: property.garages },
                  { icon: '🅿️', label: 'Parking', value: property.parking },
                  { icon: '📐', label: 'Floor area', value: `${property.floorSize}m²` },
                  { icon: '🌿', label: 'Erf size', value: property.erfSize ? `${property.erfSize.toLocaleString()}m²` : 'N/A' },
                ].map(fact => (
                  <div key={fact.label} className="flex flex-col items-center text-center p-3 rounded-[8px]" style={{ background: '#F9F6F0' }}>
                    <span className="text-xl mb-1">{fact.icon}</span>
                    <p className="font-bold text-sm" style={{ color: '#1A2820' }}>{fact.value}</p>
                    <p className="text-xs" style={{ color: '#9B9389' }}>{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-3" style={{ color: '#1A2820' }}>Description</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#4A5D52' }}>{property.description}</p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Features & Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {property.features.map(feat => (
                  <div key={feat} className="flex items-center gap-2 text-sm" style={{ color: '#4A5D52' }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#C4714A' }} />
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            {/* Financial details */}
            {(property.rates || property.levies || property.deposit) && (
              <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
                <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Financial Information</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {property.rates && (
                    <div>
                      <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Monthly rates</p>
                      <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>R {property.rates.toLocaleString()}/mo</p>
                    </div>
                  )}
                  {property.levies && (
                    <div>
                      <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Levies</p>
                      <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>R {property.levies.toLocaleString()}/mo</p>
                    </div>
                  )}
                  {property.deposit && (
                    <div>
                      <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Deposit required</p>
                      <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>R {property.deposit.toLocaleString()}</p>
                    </div>
                  )}
                  {property.availableDate && (
                    <div>
                      <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Available from</p>
                      <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>{new Date(property.availableDate).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bond Calculator */}
            {!property.isRental && (
              <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
                <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Estimated Bond Repayment</h2>
                <div className="flex gap-2 mb-4 border-b border-[#EAE5DC] pb-3">
                  {(['bond', 'afford', 'transfer'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveCalc(tab)}
                      className="px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors"
                      style={{
                        background: activeCalc === tab ? '#1A3D2B' : '#F9F6F0',
                        color: activeCalc === tab ? 'white' : '#4A5D52'
                      }}
                    >
                      {tab === 'bond' ? 'Bond repayment' : tab === 'afford' ? 'Affordability' : 'Transfer costs'}
                    </button>
                  ))}
                </div>
                {activeCalc === 'bond' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Loan amount (R)</label>
                      <input type="number" value={loanAmount} onChange={e => setLoanAmount(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6' }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Interest rate (%)</label>
                      <input type="number" step="0.25" value={interestRate} onChange={e => setInterestRate(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6' }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Loan term (years)</label>
                      <select value={loanTerm} onChange={e => setLoanTerm(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6', background: 'white' }}
                      >
                        {[10, 15, 20, 25, 30].map(y => <option key={y} value={y}>{y} years</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-3 p-4 rounded-[8px] flex items-center justify-between" style={{ background: '#F5F1EB' }}>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Estimated monthly repayment</p>
                        <p className="text-2xl font-bold" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>
                          {formatR(monthlyRepayment())} / month
                        </p>
                      </div>
                      <button onClick={() => onNavigate('calculator')} className="text-xs font-medium" style={{ color: '#1A3D2B' }}>
                        Full calculator →
                      </button>
                    </div>
                  </div>
                )}
                {activeCalc === 'afford' && (
                  <div className="p-4 rounded-[8px]" style={{ background: '#F5F1EB' }}>
                    <p className="text-sm mb-2" style={{ color: '#4A5D52' }}>To qualify for this property at the current bond rate, you need an estimated gross monthly income of:</p>
                    <p className="text-2xl font-bold" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>
                      {formatR(monthlyRepayment() / 0.28)} / month
                    </p>
                    <p className="text-xs mt-2" style={{ color: '#9B9389' }}>Based on a 28% debt-to-income guideline. This is an estimate only — contact a bond originator for a formal assessment.</p>
                  </div>
                )}
                {activeCalc === 'transfer' && (
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Transfer duty', value: formatR(Math.max(0, (property.price - 1100000) * 0.06)) },
                      { label: 'Transfer fees (est.)', value: formatR(property.price * 0.01) },
                      { label: 'Bond registration (est.)', value: formatR(parseFloat(loanAmount) * 0.01) },
                      { label: 'Total estimated cost', value: formatR(Math.max(0, (property.price - 1100000) * 0.06) + property.price * 0.01 + parseFloat(loanAmount) * 0.01) },
                    ].map(row => (
                      <div key={row.label} className="p-3 rounded-[8px]" style={{ background: '#F9F6F0' }}>
                        <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>{row.label}</p>
                        <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>{row.value}</p>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs mt-3" style={{ color: '#9B9389' }}>
                  All calculations are estimates only and subject to bank approval. Interest rate based on current prime lending rate. E&OE.
                </p>
              </div>
            )}

            {/* Map placeholder */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] overflow-hidden mb-6">
              <div className="p-4 border-b border-[#EAE5DC]">
                <h2 className="font-semibold" style={{ color: '#1A2820' }}>Location</h2>
                <p className="text-sm" style={{ color: '#6B7B6E' }}>{property.address} — exact address shown to registered buyers</p>
              </div>
              <div className="relative bg-[#C8D9CE]" style={{ height: '280px' }}>
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&auto=format"
                  alt="Location map"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#1A3D2B', boxShadow: '0 2px 8px rgba(26,45,32,0.4)' }}>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium mb-2" style={{ color: '#6B7B6E' }}>Nearby</p>
                <div className="flex flex-wrap gap-2">
                  {['Curro Schools (2.4km)', 'Checkers (1.1km)', 'Life Hospital (3.8km)', 'N1 Freeway (4.2km)'].map(poi => (
                    <span key={poi} className="px-2 py-1 text-xs rounded-[4px]" style={{ background: '#EAE5DC', color: '#4A5D52' }}>{poi}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Similar properties */}
            {similar.length > 0 && (
              <div>
                <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Similar Properties</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {similar.map(p => (
                    <PropertyCard key={p.id} property={p} onView={onViewProperty} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Agent sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-[10px] border border-[#D6D0C6] overflow-hidden mb-4" style={{ boxShadow: '0 2px 12px rgba(26,45,32,0.08)' }}>
                <div className="p-5 border-b border-[#EAE5DC]">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={agent.photo} alt={agent.name} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold" style={{ color: '#1A2820' }}>{agent.name}</p>
                      <p className="text-xs" style={{ color: '#9B9389' }}>{agent.agencyName}</p>
                      {agent.isVerified && (
                        <span className="flex items-center gap-1 text-xs mt-0.5" style={{ color: '#1A3D2B' }}>
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                          PPRA Verified
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs mb-3">
                    <span className="flex items-center gap-1" style={{ color: '#B89B5A' }}>★ {agent.rating}</span>
                    <span style={{ color: '#9B9389' }}>{agent.reviewCount} reviews</span>
                    <span style={{ color: '#9B9389' }}>·</span>
                    <span style={{ color: '#9B9389' }}>Responds {agent.responseTime.toLowerCase()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a href={`tel:${agent.phone}`} className="flex items-center justify-center gap-1.5 py-2.5 rounded-[8px] text-xs font-semibold text-white transition-colors" style={{ background: '#1A3D2B' }}>
                      📞 Call agent
                    </a>
                    <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, '')}`} className="flex items-center justify-center gap-1.5 py-2.5 rounded-[8px] text-xs font-semibold text-white" style={{ background: '#25D366' }}>
                      💬 WhatsApp
                    </a>
                  </div>
                </div>

                {/* Enquiry */}
                <div className="p-5">
                  <p className="text-sm font-medium mb-3" style={{ color: '#1A2820' }}>Send an enquiry</p>
                  <input type="text" placeholder="Your name" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
                  <input type="email" placeholder="Email address" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
                  <input type="tel" placeholder="Phone number" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
                  <textarea
                    rows={3}
                    placeholder="I'm interested in this property..."
                    value={enquiryMsg}
                    onChange={e => setEnquiryMsg(e.target.value)}
                    className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none resize-none mb-3"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                  <button
                    onClick={() => setShowViewing(true)}
                    className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white mb-2 transition-colors"
                    style={{ background: '#1A3D2B' }}
                  >
                    Request a viewing
                  </button>
                  <button className="w-full py-2.5 rounded-[8px] text-sm font-medium border transition-colors" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                    Send enquiry
                  </button>
                  <p className="text-xs text-center mt-3" style={{ color: '#9B9389' }}>
                    By contacting the agent you agree to our <span className="underline cursor-pointer">Terms</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
                  </p>
                </div>
              </div>

              {/* Rental application CTA */}
              {property.isRental && (
                <button
                  onClick={() => onNavigate('rental-application')}
                  className="w-full py-3 rounded-[10px] text-sm font-semibold text-white mb-4 transition-colors"
                  style={{ background: '#C4714A' }}
                >
                  Apply for this rental →
                </button>
              )}

              {/* Download brochure */}
              <button className="w-full py-2.5 rounded-[10px] text-sm font-medium border mb-3 flex items-center justify-center gap-2" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                ⬇ Download brochure (PDF)
              </button>
              <button className="w-full py-2.5 rounded-[10px] text-sm font-medium border flex items-center justify-center gap-2" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#9B9389' }}>
                ⚑ Report this listing
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Viewing request modal */}
      {showViewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(26,40,32,0.6)' }}>
          <div className="bg-white rounded-[12px] w-full max-w-md overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            {viewingSubmitted ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#EAE5DC' }}>
                  <svg className="w-8 h-8" style={{ color: '#1A3D2B' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Viewing Requested!</h3>
                <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>{agent.name} will confirm your viewing within {agent.responseTime.toLowerCase()}.</p>
                <button onClick={() => { setShowViewing(false); setViewingSubmitted(false); }} className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>Done</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-5 border-b border-[#EAE5DC]">
                  <h3 className="font-semibold" style={{ color: '#1A2820' }}>Request a Viewing</h3>
                  <button onClick={() => setShowViewing(false)} style={{ color: '#9B9389' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <input type="text" placeholder="Your name" className="px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                    <input type="tel" placeholder="Phone number" className="px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                    <input type="date" className="px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                    <select className="px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                      <option>09:00</option><option>10:00</option><option>11:00</option><option>14:00</option><option>15:00</option><option>16:00</option>
                    </select>
                  </div>
                  <select className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-3" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                    <option>Finance status: Pre-approved bond</option>
                    <option>Finance status: Applying for bond</option>
                    <option>Finance status: Cash buyer</option>
                    <option>Finance status: Not yet started</option>
                  </select>
                  <textarea rows={2} placeholder="Optional message to the agent..." className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none resize-none mb-4" style={{ border: '1px solid #D6D0C6' }} />
                  <button
                    onClick={() => setViewingSubmitted(true)}
                    className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white"
                    style={{ background: '#1A3D2B' }}
                  >
                    Confirm viewing request
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white border-t border-[#D6D0C6] px-4 py-3 flex gap-2 z-40">
        <a href={`tel:${agent.phone}`} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>
          📞 Call
        </a>
        <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, '')}`} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#25D366' }}>
          WhatsApp
        </a>
        <button onClick={() => setShowViewing(true)} className="flex-1 py-2.5 rounded-[8px] text-sm font-semibold border" style={{ border: '1px solid #1A3D2B', color: '#1A3D2B' }}>
          Viewing
        </button>
      </div>
    </div>
  );
}
