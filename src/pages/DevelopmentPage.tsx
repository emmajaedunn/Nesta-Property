import { useState } from 'react';
import { developments, agents } from '../data/mockData';

interface DevelopmentPageProps {
  onNavigate: (page: string) => void;
}

export default function DevelopmentPage({ onNavigate }: DevelopmentPageProps) {
  const [activeImg, setActiveImg] = useState(0);
  const [activeUnit, setActiveUnit] = useState('');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const dev = developments[1];
  const agent = agents.find(a => a.id === dev.agentId) ?? agents[0];

  const unitTypes = [
    { type: '1 Bedroom', size: '55–75m²', priceFrom: 2800000, available: 8 },
    { type: '2 Bedroom', size: '85–110m²', priceFrom: 4200000, available: 18 },
    { type: '3 Bedroom', size: '130–160m²', priceFrom: 7500000, available: 12 },
    { type: 'Duplex Penthouse', size: '210–260m²', priceFrom: 11000000, available: 6 },
  ];

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      {/* Hero */}
      <div className="relative bg-[#1A2820]" style={{ height: '480px' }}>
        <img
          src={dev.images[activeImg]}
          alt={dev.name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,40,32,0.85) 0%, transparent 60%)' }} />

        {/* Gallery thumbs */}
        <div className="absolute bottom-6 left-6 flex gap-2">
          {dev.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className="w-14 h-10 rounded-[6px] overflow-hidden transition-all"
              style={{ opacity: i === activeImg ? 1 : 0.5, border: i === activeImg ? '2px solid white' : '2px solid transparent' }}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <div className="absolute bottom-6 right-6 flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: '#C4714A' }}>
            {dev.status === 'under-construction' ? 'Under Construction' : dev.status === 'selling' ? 'Now Selling' : dev.status}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: '#C4714A' }}>New Development</p>
              <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>{dev.name}</h1>
              <p className="text-lg mb-3" style={{ color: '#6B7B6E' }}>{dev.location}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span style={{ color: '#4A5D52' }}><strong style={{ color: '#1A2820' }}>Developer:</strong> {dev.developer}</span>
                <span style={{ color: '#4A5D52' }}><strong style={{ color: '#1A2820' }}>Est. completion:</strong> {dev.completionDate}</span>
                <span style={{ color: '#4A5D52' }}><strong style={{ color: '#1A2820' }}>Units available:</strong> {dev.availableUnits} of {dev.totalUnits}</span>
              </div>
            </div>

            {/* Price range */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Starting from</p>
                <p className="text-3xl font-bold" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>
                  R {(dev.priceFrom / 1000000).toFixed(1)}m
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs mb-0.5" style={{ color: '#9B9389' }}>Up to</p>
                <p className="text-2xl font-bold" style={{ color: '#1A2820', fontFamily: 'Playfair Display, serif' }}>
                  R {(dev.priceTo / 1000000).toFixed(0)}m
                </p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: '#EAE5DC', color: '#4A5D52' }}>Transfer cost incentives</span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: '#EAE5DC', color: '#4A5D52' }}>Bond cost coverage</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-3" style={{ color: '#1A2820' }}>About this development</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#4A5D52' }}>{dev.description}</p>
            </div>

            {/* Unit types */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Available unit types</h2>
              <div className="space-y-3">
                {unitTypes.map(unit => (
                  <button
                    key={unit.type}
                    onClick={() => setActiveUnit(activeUnit === unit.type ? '' : unit.type)}
                    className="w-full p-4 rounded-[8px] border text-left transition-all"
                    style={{
                      border: activeUnit === unit.type ? '1px solid #1A3D2B' : '1px solid #D6D0C6',
                      background: activeUnit === unit.type ? '#F5F1EB' : '#F9F6F0',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#1A2820' }}>{unit.type}</p>
                        <p className="text-xs" style={{ color: '#9B9389' }}>{unit.size}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm" style={{ color: '#1A3D2B' }}>From R {(unit.priceFrom / 1000000).toFixed(1)}m</p>
                        <p className="text-xs" style={{ color: '#9B9389' }}>{unit.available} available</p>
                      </div>
                    </div>
                    {activeUnit === unit.type && (
                      <div className="mt-3 pt-3 border-t border-[#D6D0C6]">
                        <div className="grid grid-cols-3 gap-3 text-center">
                          {['Floor plan A', 'Floor plan B', 'Floor plan C'].map(plan => (
                            <div key={plan} className="p-3 rounded-[6px] bg-white border border-[#D6D0C6]">
                              <div className="bg-[#EAE5DC] rounded mb-2 flex items-center justify-center" style={{ height: '60px' }}>
                                <span className="text-xs" style={{ color: '#9B9389' }}>Floor plan</span>
                              </div>
                              <p className="text-xs" style={{ color: '#4A5D52' }}>{plan}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <h2 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Development amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {dev.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-2 text-sm" style={{ color: '#4A5D52' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#C4714A' }} />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Construction progress */}
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold" style={{ color: '#1A2820' }}>Construction progress</h2>
                <span className="text-sm font-medium" style={{ color: '#1A3D2B' }}>38% complete</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden mb-3" style={{ background: '#EAE5DC' }}>
                <div className="h-full rounded-full transition-all" style={{ width: '38%', background: '#1A3D2B' }} />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: 'Foundation', status: 'done' },
                  { label: 'Structure', status: 'in-progress' },
                  { label: 'Finishing', status: 'pending' },
                ].map(phase => (
                  <div key={phase.label}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center mx-auto mb-1"
                      style={{ background: phase.status === 'done' ? '#1A3D2B' : phase.status === 'in-progress' ? '#C4714A' : '#EAE5DC' }}>
                      {phase.status === 'done' && <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                    </div>
                    <p className="text-xs" style={{ color: '#4A5D52' }}>{phase.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Location map */}
            <div className="rounded-[10px] overflow-hidden bg-[#C8D9CE]" style={{ height: '250px' }}>
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&auto=format" alt="Location" className="w-full h-full object-cover opacity-80" />
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] overflow-hidden sticky top-24" style={{ boxShadow: '0 2px 12px rgba(26,45,32,0.08)' }}>
              {enquirySubmitted ? (
                <div className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: '#EAE5DC' }}>
                    <svg className="w-6 h-6" style={{ color: '#1A3D2B' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="font-semibold mb-1" style={{ color: '#1A2820' }}>Enquiry sent!</p>
                  <p className="text-xs mb-4" style={{ color: '#6B7B6E' }}>Our team will contact you within 24 hours.</p>
                  <button onClick={() => setEnquirySubmitted(false)} className="text-xs font-medium" style={{ color: '#1A3D2B' }}>Send another enquiry</button>
                </div>
              ) : (
                <>
                  <div className="p-5 border-b border-[#EAE5DC]">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={agent.photo} alt={agent.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#1A2820' }}>{agent.name}</p>
                        <p className="text-xs" style={{ color: '#9B9389' }}>Development specialist</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <a href={`tel:${agent.phone}`} className="flex items-center justify-center gap-1.5 py-2 rounded-[8px] text-xs font-semibold text-white" style={{ background: '#1A3D2B' }}>📞 Call</a>
                      <a href="#" className="flex items-center justify-center gap-1.5 py-2 rounded-[8px] text-xs font-semibold text-white" style={{ background: '#25D366' }}>💬 WhatsApp</a>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="font-medium text-sm mb-3" style={{ color: '#1A2820' }}>Register your interest</p>
                    <div className="space-y-2">
                      <input type="text" placeholder="Full name" className="w-full px-3 py-2 rounded-[8px] text-xs border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                      <input type="email" placeholder="Email" className="w-full px-3 py-2 rounded-[8px] text-xs border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                      <input type="tel" placeholder="Phone" className="w-full px-3 py-2 rounded-[8px] text-xs border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                      <select className="w-full px-3 py-2 rounded-[8px] text-xs border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                        <option>Unit type interested in...</option>
                        {unitTypes.map(u => <option key={u.type}>{u.type}</option>)}
                      </select>
                      <select className="w-full px-3 py-2 rounded-[8px] text-xs border outline-none" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                        <option>Finance status...</option>
                        <option>Cash buyer</option>
                        <option>Pre-approved bond</option>
                        <option>Applying for bond</option>
                      </select>
                    </div>
                    <button
                      onClick={() => setEnquirySubmitted(true)}
                      className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white mt-3"
                      style={{ background: '#1A3D2B' }}
                    >
                      Register interest
                    </button>
                    <button className="w-full py-2 rounded-[8px] text-xs font-medium mt-2 border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                      📅 Book a site visit
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Other developments */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Other New Developments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {developments.filter(d => d.id !== dev.id).map(d => (
              <button key={d.id} onClick={() => onNavigate('development')} className="group relative rounded-[10px] overflow-hidden bg-[#1A2820] text-left" style={{ height: '240px' }}>
                <img src={d.images[0]} alt={d.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-50 transition-opacity" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,40,32,0.85) 0%, transparent 60%)' }} />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold mb-0.5" style={{ fontFamily: 'Playfair Display, serif' }}>{d.name}</p>
                  <p className="text-xs mb-1" style={{ color: '#C8D9CE' }}>{d.location}</p>
                  <p className="text-xs" style={{ color: '#C8D9CE' }}>From R {(d.priceFrom / 1000000).toFixed(1)}m</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
