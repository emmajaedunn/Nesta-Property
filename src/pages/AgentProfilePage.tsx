import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { agents, properties } from '../data/mockData';

interface AgentProfilePageProps {
  onNavigate: (page: string) => void;
  onViewProperty: (id: string) => void;
}

export default function AgentProfilePage({ onViewProperty }: AgentProfilePageProps) {
  const [activeTab, setActiveTab] = useState('Listings');
  const [showValForm, setShowValForm] = useState(false);
  const [valSubmitted, setValSubmitted] = useState(false);
  const agent = agents[0];
  const agentListings = properties.filter(p => p.agentId === agent.id);

  const reviews = [
    { name: 'Sarah van Wyk', rating: 5, date: 'November 2024', text: "Sipho was absolutely fantastic. He went above and beyond to help us find the perfect Cape Town apartment. His knowledge of the Atlantic Seaboard is unmatched." },
    { name: 'Michael Botha', rating: 5, date: 'October 2024', text: "Sold our Sea Point property in under two weeks at above asking price. Professional, honest and genuinely invested in our outcome. Highly recommend." },
    { name: 'Nomvula Dlamini', rating: 4, date: 'September 2024', text: "Great agent who knows Cape Town inside out. Communication was excellent throughout the process. Would definitely work with Sipho again." },
  ];

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      {/* Agent header */}
      <div className="bg-white border-b border-[#D6D0C6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="relative flex-shrink-0">
              <img src={agent.photo} alt={agent.name} className="w-28 h-28 rounded-full object-cover" style={{ border: '3px solid #EAE5DC' }} />
              {agent.isVerified && (
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#1A3D2B' }}>
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>{agent.name}</h1>
                  <p className="font-medium mb-1" style={{ color: '#4A5D52' }}>{agent.agencyName}</p>
                  <div className="flex flex-wrap gap-3 mb-3">
                    <span className="flex items-center gap-1 text-sm" style={{ color: '#B89B5A' }}>★ {agent.rating} <span style={{ color: '#9B9389' }}>({agent.reviewCount} reviews)</span></span>
                    <span className="text-sm" style={{ color: '#9B9389' }}>· {agent.yearsExperience} years experience</span>
                    <span className="text-sm" style={{ color: '#9B9389' }}>· {agent.activeListings} active listings</span>
                    <span className="text-sm" style={{ color: '#9B9389' }}>· {agent.soldThisYear} sold this year</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {agent.areas.map(a => (
                      <span key={a} className="px-2 py-0.5 text-xs rounded-full" style={{ background: '#EAE5DC', color: '#4A5D52' }}>{a}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  <div className="flex gap-2">
                    <a href={`tel:${agent.phone}`} className="flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>
                      📞 Call
                    </a>
                    <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, '')}`} className="flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#25D366' }}>
                      💬 WhatsApp
                    </a>
                    <button onClick={() => setShowValForm(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-sm font-semibold border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                      📊 Valuation
                    </button>
                  </div>
                  <p className="text-xs" style={{ color: '#9B9389' }}>Responds {agent.responseTime.toLowerCase()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 border-b border-[#D6D0C6] mb-6">
              {['Listings', 'Reviews', 'About'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-4 py-2.5 text-sm font-medium transition-colors"
                  style={{
                    color: activeTab === tab ? '#1A3D2B' : '#6B7B6E',
                    borderBottom: activeTab === tab ? '2px solid #1A3D2B' : '2px solid transparent',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Listings' && (
              <div>
                <p className="text-sm mb-5" style={{ color: '#6B7B6E' }}>{agentListings.length} active listings</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {agentListings.map(p => (
                    <PropertyCard key={p.id} property={p} onView={onViewProperty} />
                  ))}
                </div>
                {agentListings.length === 0 && (
                  <p className="text-sm text-center py-8" style={{ color: '#9B9389' }}>No active listings at this time.</p>
                )}
              </div>
            )}

            {activeTab === 'Reviews' && (
              <div className="space-y-5">
                <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-5xl font-bold" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{agent.rating}</p>
                    <div className="flex gap-0.5 justify-center my-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < Math.round(agent.rating) ? '#B89B5A' : '#D6D0C6' }}>★</span>
                      ))}
                    </div>
                    <p className="text-xs" style={{ color: '#9B9389' }}>{agent.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(n => {
                      const pct = n === 5 ? 78 : n === 4 ? 16 : n === 3 ? 4 : 1;
                      return (
                        <div key={n} className="flex items-center gap-2 mb-1">
                          <span className="text-xs w-4" style={{ color: '#9B9389' }}>{n}</span>
                          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: '#EAE5DC' }}>
                            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#B89B5A' }} />
                          </div>
                          <span className="text-xs w-6 text-right" style={{ color: '#9B9389' }}>{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {reviews.map((rev, i) => (
                  <div key={i} className="bg-white rounded-[10px] border border-[#D6D0C6] p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-sm" style={{ color: '#1A2820' }}>{rev.name}</p>
                        <p className="text-xs" style={{ color: '#9B9389' }}>{rev.date}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, j) => (
                          <span key={j} style={{ color: '#B89B5A' }}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: '#4A5D52' }}>{rev.text}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'About' && (
              <div className="space-y-6">
                <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5">
                  <h3 className="font-semibold mb-3" style={{ color: '#1A2820' }}>About {agent.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4A5D52' }}>{agent.bio}</p>
                </div>
                <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5">
                  <h3 className="font-semibold mb-3" style={{ color: '#1A2820' }}>Qualifications & certifications</h3>
                  <div className="space-y-2">
                    {agent.qualifications.map(q => (
                      <div key={q} className="flex items-center gap-2 text-sm" style={{ color: '#4A5D52' }}>
                        <span style={{ color: '#1A3D2B' }}>✓</span> {q}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#4A5D52' }}>
                      <span style={{ color: '#1A3D2B' }}>✓</span> FFC: {agent.ffc}
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5">
                  <h3 className="font-semibold mb-3" style={{ color: '#1A2820' }}>Specialities</h3>
                  <div className="flex flex-wrap gap-2">
                    {agent.specialities.map(s => (
                      <span key={s} className="px-3 py-1 rounded-full text-sm" style={{ background: '#EAE5DC', color: '#4A5D52' }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5">
                  <h3 className="font-semibold mb-3" style={{ color: '#1A2820' }}>Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {agent.languages.map(l => (
                      <span key={l} className="px-3 py-1 rounded-full text-sm" style={{ background: '#EAE5DC', color: '#4A5D52' }}>{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Contact sidebar */}
          <div>
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-5 sticky top-24">
              <p className="font-semibold mb-4" style={{ color: '#1A2820' }}>Contact {agent.name.split(' ')[0]}</p>
              <input type="text" placeholder="Your name" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
              <input type="email" placeholder="Email" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
              <input type="tel" placeholder="Phone" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6' }} />
              <select className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none mb-2" style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}>
                <option>I'm looking to buy</option>
                <option>I'm looking to rent</option>
                <option>I want to sell</option>
                <option>I'd like a valuation</option>
              </select>
              <textarea rows={3} placeholder="Message..." className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none resize-none mb-3" style={{ border: '1px solid #D6D0C6' }} />
              <button className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white mb-2" style={{ background: '#1A3D2B' }}>Send message</button>
              <div className="grid grid-cols-2 gap-2">
                <a href={`tel:${agent.phone}`} className="flex items-center justify-center gap-1.5 py-2 rounded-[8px] text-xs font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                  📞 {agent.phone.split(' ').slice(0, 2).join(' ')}
                </a>
                <a href={`https://wa.me/`} className="flex items-center justify-center gap-1.5 py-2 rounded-[8px] text-xs font-semibold text-white" style={{ background: '#25D366' }}>
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent directory preview */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-xl font-semibold mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Other Agents in Cape Town</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {agents.slice(1, 4).map(a => (
            <div key={a.id} className="bg-white rounded-[10px] p-5 border border-[#D6D0C6] flex items-center gap-4">
              <img src={a.photo} alt={a.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-sm truncate" style={{ color: '#1A2820' }}>{a.name}</p>
                <p className="text-xs truncate" style={{ color: '#9B9389' }}>{a.agencyName}</p>
                <p className="text-xs mt-0.5" style={{ color: '#B89B5A' }}>★ {a.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Valuation modal */}
      {showValForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(26,40,32,0.6)' }}>
          <div className="bg-white rounded-[12px] w-full max-w-md" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            {valSubmitted ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#EAE5DC' }}>
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Valuation Requested!</h3>
                <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>{agent.name} will be in touch shortly to arrange your property valuation.</p>
                <button onClick={() => { setShowValForm(false); setValSubmitted(false); }} className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>Done</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-5 border-b border-[#EAE5DC]">
                  <h3 className="font-semibold" style={{ color: '#1A2820' }}>Request a Valuation</h3>
                  <button onClick={() => setShowValForm(false)} style={{ color: '#9B9389' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="p-5 space-y-3">
                  <input type="text" placeholder="Property address" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  <input type="text" placeholder="Your name" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  <input type="tel" placeholder="Phone number" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  <button onClick={() => setValSubmitted(true)} className="w-full py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>Submit request</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
