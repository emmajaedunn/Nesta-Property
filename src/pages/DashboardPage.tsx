import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties, agents } from '../data/mockData';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  onViewProperty: (id: string) => void;
}

const tabs = ['Saved properties', 'Saved searches', 'Viewings', 'Enquiries', 'Listed properties', 'Profile'];

export default function DashboardPage({ onNavigate, onViewProperty }: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState('Saved properties');
  const savedProps = properties.slice(0, 3);
  const agent = agents[0];

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
              My Dashboard
            </h1>
            <p style={{ color: '#6B7B6E' }}>Welcome back, Thabo</p>
          </div>
          <button
            onClick={() => onNavigate('sell')}
            className="px-5 py-2.5 rounded-[8px] text-sm font-semibold text-white"
            style={{ background: '#1A3D2B' }}
          >
            + List a property
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Saved properties', value: '3', icon: '❤️' },
            { label: 'Saved searches', value: '2', icon: '🔍' },
            { label: 'Upcoming viewings', value: '1', icon: '📅' },
            { label: 'Active enquiries', value: '4', icon: '💬' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-[10px] p-5 border border-[#D6D0C6]" style={{ boxShadow: '0 1px 6px rgba(26,45,32,0.05)' }}>
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-2xl font-bold mb-0.5" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{stat.value}</p>
              <p className="text-xs" style={{ color: '#6B7B6E' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-[#D6D0C6] mb-6 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors"
              style={{
                color: activeTab === tab ? '#1A3D2B' : '#6B7B6E',
                borderBottom: activeTab === tab ? '2px solid #1A3D2B' : '2px solid transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'Saved properties' && (
          <div>
            <p className="text-sm mb-5" style={{ color: '#6B7B6E' }}>{savedProps.length} properties saved</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedProps.map(p => (
                <PropertyCard key={p.id} property={p} onView={onViewProperty} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Saved searches' && (
          <div className="space-y-4">
            {[
              { name: 'Cape Town Atlantic Seaboard, 3+ bed', count: 12, lastRun: '2 hours ago', alerts: true },
              { name: 'Bryanston estate homes, R5m–R10m', count: 8, lastRun: '5 hours ago', alerts: false },
            ].map((search, i) => (
              <div key={i} className="bg-white rounded-[10px] p-5 border border-[#D6D0C6] flex items-center justify-between">
                <div>
                  <p className="font-medium mb-1" style={{ color: '#1A2820' }}>{search.name}</p>
                  <p className="text-sm" style={{ color: '#6B7B6E' }}>
                    {search.count} new results · Last checked {search.lastRun}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <div
                      className="relative w-9 h-5 rounded-full transition-colors"
                      style={{ background: search.alerts ? '#1A3D2B' : '#D6D0C6' }}
                      onClick={() => {}}
                    >
                      <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform" style={{ transform: search.alerts ? 'translateX(16px)' : 'translateX(0)' }} />
                    </div>
                    <span style={{ color: '#4A5D52' }}>Alerts</span>
                  </label>
                  <button className="px-3 py-1.5 rounded-[6px] text-xs font-medium" style={{ background: '#EAE5DC', color: '#1A3D2B' }}>View results</button>
                  <button className="text-xs" style={{ color: '#9B9389' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Viewings' && (
          <div className="space-y-4">
            <div className="bg-white rounded-[10px] p-5 border border-[#D6D0C6]">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-20 h-16 rounded-[8px] overflow-hidden bg-[#EAE5DC] flex-shrink-0">
                    <img src={properties[0].images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium mb-0.5" style={{ color: '#1A2820' }}>{properties[0].title}</p>
                    <p className="text-sm mb-1" style={{ color: '#6B7B6E' }}>{properties[0].suburb}, {properties[0].city}</p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs rounded-full font-medium" style={{ background: '#EAE5DC', color: '#1A3D2B' }}>Confirmed</span>
                      <span className="text-xs" style={{ color: '#4A5D52' }}>📅 Thursday 16 Jan 2025 at 10:00</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-[6px] text-xs font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>Reschedule</button>
                  <button className="px-3 py-1.5 rounded-[6px] text-xs font-medium" style={{ background: '#EAE5DC', color: '#1A3D2B' }}>
                    📞 Call {agent.name}
                  </button>
                </div>
              </div>
            </div>
            <p className="text-sm text-center py-4" style={{ color: '#9B9389' }}>No past viewings to show.</p>
          </div>
        )}

        {activeTab === 'Enquiries' && (
          <div className="space-y-3">
            {[
              { agent: agents[0], property: properties[0], message: "Thank you for your enquiry. The property is available for viewing from next week onwards.", time: '2 hours ago', unread: true },
              { agent: agents[1], property: properties[2], message: "Hi there! I'd be happy to arrange a viewing. Are you available this weekend?", time: '1 day ago', unread: false },
              { agent: agents[2], property: properties[3], message: "The seller has accepted a similar offer on this property. Would you be interested in other farms in the area?", time: '3 days ago', unread: false },
            ].map((msg, i) => (
              <div key={i} className="bg-white rounded-[10px] p-5 border border-[#D6D0C6] flex gap-4 cursor-pointer hover:border-[#8FA897] transition-colors">
                <img src={msg.agent.photo} alt={msg.agent.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <p className="font-medium text-sm" style={{ color: '#1A2820' }}>{msg.agent.name} — {msg.agent.agencyName}</p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {msg.unread && <span className="w-2 h-2 rounded-full" style={{ background: '#C4714A' }} />}
                      <span className="text-xs" style={{ color: '#9B9389' }}>{msg.time}</span>
                    </div>
                  </div>
                  <p className="text-xs mb-1" style={{ color: '#9B9389' }}>{msg.property.title}</p>
                  <p className="text-sm line-clamp-1" style={{ color: '#4A5D52' }}>{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Listed properties' && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#EAE5DC' }}>
              <span className="text-2xl">🏠</span>
            </div>
            <h3 className="font-semibold mb-2" style={{ color: '#1A2820' }}>No active listings</h3>
            <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>You haven't listed any properties yet. It only takes a few minutes to get started.</p>
            <button onClick={() => onNavigate('sell')} className="px-6 py-3 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>
              List a property
            </button>
          </div>
        )}

        {activeTab === 'Profile' && (
          <div className="max-w-lg">
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-6 mb-4">
              <h3 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Personal information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>First name</label>
                    <input defaultValue="Thabo" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Last name</label>
                    <input defaultValue="Sithole" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Email address</label>
                  <input defaultValue="thabo.sithole@email.com" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Phone number</label>
                  <input defaultValue="+27 82 345 6789" className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
              </div>
              <button className="mt-4 px-5 py-2.5 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>Save changes</button>
            </div>
            <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-6">
              <h3 className="font-semibold mb-4" style={{ color: '#1A2820' }}>Notifications & alerts</h3>
              {['Property alerts', 'New matching listings', 'Price changes', 'Viewing reminders', 'Platform updates'].map(pref => (
                <div key={pref} className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: '#EAE5DC' }}>
                  <span className="text-sm" style={{ color: '#4A5D52' }}>{pref}</span>
                  <div className="relative w-9 h-5 rounded-full" style={{ background: '#1A3D2B' }}>
                    <div className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
