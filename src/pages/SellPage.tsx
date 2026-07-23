import { useState } from 'react';

interface SellPageProps {
  onNavigate: (page: string) => void;
}

const steps = [
  'Listing type',
  'Property category',
  'Address',
  'Property details',
  'Pricing',
  'Features',
  'Photos & media',
  'Description',
  'Contact preferences',
  'Preview',
  'Choose package',
  'Submit',
];

export default function SellPage({ onNavigate }: SellPageProps) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    listingType: '',
    category: '',
    address: '',
    suburb: '',
    city: '',
    province: '',
    bedrooms: '',
    bathrooms: '',
    garages: '',
    floorSize: '',
    erfSize: '',
    ownershipType: '',
    price: '',
    rates: '',
    levies: '',
    features: [] as string[],
    description: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    package: '',
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const featureOptions = ['Swimming pool', 'Solar panels', 'Inverter', 'Borehole', 'JoJo tank', 'Fibre internet', 'Garden', 'Staff quarters', 'CCTV', 'Electric fence', 'Home automation', 'Double garage'];

  const toggleFeature = (feat: string) => {
    setForm(f => ({
      ...f,
      features: f.features.includes(feat) ? f.features.filter(x => x !== feat) : [...f.features, feat]
    }));
  };

  const canProceed = () => {
    if (step === 0) return !!form.listingType;
    if (step === 1) return !!form.category;
    if (step === 2) return !!form.address && !!form.city;
    return true;
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#F5F1EB' }}>
        <div className="max-w-md text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#EAE5DC' }}>
            <svg className="w-10 h-10" style={{ color: '#1A3D2B' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
            Listing Submitted!
          </h1>
          <p className="mb-2" style={{ color: '#4A5D52' }}>
            Your property listing has been received and is currently under review. We'll verify your listing and have it live within <strong>24 hours</strong>.
          </p>
          <p className="text-sm mb-8" style={{ color: '#9B9389' }}>
            A confirmation has been sent to {form.contactEmail || 'your email address'}.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setSubmitted(false); setStep(0); }} className="px-6 py-3 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>
              List another property
            </button>
            <button onClick={() => onNavigate('dashboard')} className="px-6 py-3 rounded-[8px] text-sm font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
              Go to dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
            List Your Property
          </h1>
          <p style={{ color: '#6B7B6E' }}>Step {step + 1} of {steps.length} — {steps[step]}</p>
        </div>

        {/* Progress */}
        <div className="flex gap-1 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className="flex-1 h-1.5 rounded-full transition-all"
              style={{ background: i <= step ? '#1A3D2B' : '#D6D0C6' }}
            />
          ))}
        </div>

        {/* Step content */}
        <div className="bg-white rounded-[12px] border border-[#D6D0C6] overflow-hidden mb-6" style={{ boxShadow: '0 2px 12px rgba(26,45,32,0.06)' }}>
          {step === 0 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>What would you like to do?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { value: 'sale', label: 'Sell my property', icon: '🏠', desc: 'List for sale — freehold, sectional title or share block' },
                  { value: 'rent', label: 'Rent out my property', icon: '🔑', desc: 'Find quality tenants for your rental property' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => update('listingType', opt.value)}
                    className="p-5 rounded-[10px] border-2 text-left transition-all"
                    style={{
                      border: form.listingType === opt.value ? '2px solid #1A3D2B' : '2px solid #D6D0C6',
                      background: form.listingType === opt.value ? '#F5F1EB' : 'white',
                    }}
                  >
                    <span className="text-3xl mb-3 block">{opt.icon}</span>
                    <p className="font-semibold mb-1" style={{ color: '#1A2820' }}>{opt.label}</p>
                    <p className="text-sm" style={{ color: '#6B7B6E' }}>{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>What type of property is it?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { value: 'house', label: 'House', icon: '🏠' },
                  { value: 'apartment', label: 'Apartment', icon: '🏢' },
                  { value: 'townhouse', label: 'Townhouse', icon: '🏘️' },
                  { value: 'land', label: 'Vacant land', icon: '🌿' },
                  { value: 'farm', label: 'Farm / Smallholding', icon: '🌾' },
                  { value: 'commercial', label: 'Commercial', icon: '🏪' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => update('category', opt.value)}
                    className="p-4 rounded-[10px] border-2 text-center transition-all"
                    style={{
                      border: form.category === opt.value ? '2px solid #1A3D2B' : '2px solid #D6D0C6',
                      background: form.category === opt.value ? '#F5F1EB' : 'white',
                    }}
                  >
                    <span className="text-2xl mb-2 block">{opt.icon}</span>
                    <p className="text-sm font-medium" style={{ color: '#1A2820' }}>{opt.label}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Where is the property?</h2>
              <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>Enter the full address and drop a pin on the map to confirm the location.</p>
              <div className="space-y-3">
                <input type="text" placeholder="Street address" value={form.address} onChange={e => update('address', e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6' }}
                />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="Suburb" value={form.suburb} onChange={e => update('suburb', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                  <input type="text" placeholder="City" value={form.city} onChange={e => update('city', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <select value={form.province} onChange={e => update('province', e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6', background: 'white', color: form.province ? '#1A2820' : '#9B9389' }}
                >
                  <option value="">Select province</option>
                  {['Western Cape', 'Gauteng', 'KwaZulu-Natal', 'Eastern Cape', 'Limpopo', 'Mpumalanga', 'North West', 'Free State', 'Northern Cape'].map(p => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>
              {/* Map placeholder */}
              <div className="mt-4 rounded-[10px] overflow-hidden bg-[#C8D9CE] relative" style={{ height: '200px' }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop&auto=format" alt="Map" className="w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-sm font-medium px-4 py-2 rounded-full bg-white/90" style={{ color: '#1A3D2B' }}>
                    📍 Click to place map pin
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Property details</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { key: 'bedrooms', label: 'Bedrooms' },
                  { key: 'bathrooms', label: 'Bathrooms' },
                  { key: 'garages', label: 'Garages' },
                  { key: 'floorSize', label: 'Floor size (m²)' },
                  { key: 'erfSize', label: 'Erf size (m²)' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>{field.label}</label>
                    <input
                      type="number"
                      value={(form as unknown as Record<string, string>)[field.key]}
                      onChange={e => update(field.key, e.target.value)}
                      className="w-full px-3 py-2.5 rounded-[8px] text-sm border outline-none"
                      style={{ border: '1px solid #D6D0C6' }}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Ownership type</label>
                  <select value={form.ownershipType} onChange={e => update('ownershipType', e.target.value)}
                    className="w-full px-3 py-2.5 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6', background: 'white', color: '#4A5D52' }}
                  >
                    <option value="">Select</option>
                    <option>Freehold</option>
                    <option>Sectional title</option>
                    <option>Share block</option>
                    <option>Life rights</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>
                {form.listingType === 'rent' ? 'Rental pricing' : 'Asking price'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>
                    {form.listingType === 'rent' ? 'Monthly rental (R)' : 'Asking price (R)'}
                  </label>
                  <input
                    type="text"
                    placeholder={form.listingType === 'rent' ? 'e.g. 18 500' : 'e.g. 3 250 000'}
                    value={form.price}
                    onChange={e => update('price', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Monthly rates (R)</label>
                    <input type="text" value={form.rates} onChange={e => update('rates', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                      style={{ border: '1px solid #D6D0C6' }}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Monthly levies (R)</label>
                    <input type="text" value={form.levies} onChange={e => update('levies', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                      style={{ border: '1px solid #D6D0C6' }}
                    />
                  </div>
                </div>
                <div className="p-4 rounded-[8px]" style={{ background: '#F9F6F0', border: '1px solid #EAE5DC' }}>
                  <p className="text-xs font-medium mb-1" style={{ color: '#6B7B6E' }}>Pricing tips</p>
                  <ul className="text-xs space-y-1" style={{ color: '#4A5D52' }}>
                    <li>• Properties priced within 5% of market value sell 3× faster</li>
                    <li>• Include rates and levies to attract serious buyers</li>
                    <li>• Our free valuation tool can help you set the right price</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Features & amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {featureOptions.map(feat => (
                  <label key={feat} className="flex items-center gap-2.5 cursor-pointer p-3 rounded-[8px] border transition-all"
                    style={{
                      border: form.features.includes(feat) ? '1px solid #1A3D2B' : '1px solid #D6D0C6',
                      background: form.features.includes(feat) ? '#F5F1EB' : 'white',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={form.features.includes(feat)}
                      onChange={() => toggleFeature(feat)}
                      style={{ accentColor: '#1A3D2B' }}
                    />
                    <span className="text-sm" style={{ color: '#1A2820' }}>{feat}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Upload photos & media</h2>
              <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>Add up to 40 high-resolution photos. You can also upload a video, floor plan and compliance certificates.</p>
              <div className="border-2 border-dashed rounded-[10px] p-12 text-center mb-4" style={{ borderColor: '#D6D0C6' }}>
                <div className="text-4xl mb-3">📷</div>
                <p className="font-medium mb-1" style={{ color: '#1A2820' }}>Drag and drop your photos here</p>
                <p className="text-sm mb-4" style={{ color: '#9B9389' }}>JPG, PNG — up to 20MB per file</p>
                <button className="px-5 py-2 rounded-[8px] text-sm font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                  Browse files
                </button>
              </div>
              <div className="p-4 rounded-[8px]" style={{ background: '#F9F6F0', border: '1px solid #EAE5DC' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: '#1A3D2B' }}>📸 Photography tips for better listings</p>
                <ul className="text-xs space-y-1" style={{ color: '#4A5D52' }}>
                  <li>• Shoot during golden hour for warm, natural lighting</li>
                  <li>• Ensure rooms are tidy and well-lit before photographing</li>
                  <li>• Include a front exterior, garden, kitchen and main bedroom</li>
                  <li>• Listings with 20+ photos receive 60% more enquiries</li>
                </ul>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Write your listing description</h2>
              <p className="text-sm mb-4" style={{ color: '#6B7B6E' }}>A compelling description increases enquiries. Be honest and specific about the property's best features.</p>
              <textarea
                rows={8}
                placeholder="e.g. Nestled in a tree-lined street in the heart of Bryanston, this beautifully renovated 4-bedroom family home offers the perfect blend of style and practicality..."
                value={form.description}
                onChange={e => update('description', e.target.value)}
                className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none resize-none mb-3"
                style={{ border: '1px solid #D6D0C6' }}
              />
              <div className="flex justify-between text-xs" style={{ color: '#9B9389' }}>
                <span>{form.description.length} characters</span>
                <button className="font-medium" style={{ color: '#1A3D2B' }}>✨ Generate with AI</button>
              </div>
            </div>
          )}

          {step === 8 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Contact & viewing preferences</h2>
              <div className="space-y-3 mb-6">
                <input type="text" placeholder="Full name" value={form.contactName} onChange={e => update('contactName', e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6' }}
                />
                <input type="email" placeholder="Email address" value={form.contactEmail} onChange={e => update('contactEmail', e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6' }}
                />
                <input type="tel" placeholder="Phone / WhatsApp number" value={form.contactPhone} onChange={e => update('contactPhone', e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                  style={{ border: '1px solid #D6D0C6' }}
                />
              </div>
              <p className="text-sm font-medium mb-3" style={{ color: '#1A2820' }}>Preferred viewing times</p>
              <div className="grid grid-cols-3 gap-2">
                {['Weekday mornings', 'Weekday afternoons', 'Weekends', 'By appointment', 'Show days', 'Anytime'].map(t => (
                  <label key={t} className="flex items-center gap-2 cursor-pointer text-sm p-2 rounded-[6px]" style={{ color: '#4A5D52' }}>
                    <input type="checkbox" style={{ accentColor: '#1A3D2B' }} />
                    {t}
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 9 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Preview your listing</h2>
              <div className="rounded-[10px] border border-[#D6D0C6] overflow-hidden">
                <div className="bg-[#C8D9CE] flex items-center justify-center" style={{ height: '200px' }}>
                  <span className="text-4xl">📸</span>
                </div>
                <div className="p-5">
                  <p className="text-lg font-bold mb-1" style={{ color: '#1A3D2B' }}>
                    {form.listingType === 'rent' ? `R ${form.price || '—'} per month` : `R ${form.price || '—'}`}
                  </p>
                  <p className="font-medium mb-1" style={{ color: '#1A2820' }}>
                    {[form.category, form.bedrooms && `${form.bedrooms} bedroom`].filter(Boolean).join(' · ')} — {form.suburb || 'Suburb'}, {form.city || 'City'}
                  </p>
                  <p className="text-sm mb-3" style={{ color: '#6B7B6E' }}>{form.address}</p>
                  <div className="flex gap-3 text-xs mb-3" style={{ color: '#4A5D52' }}>
                    {form.bedrooms && <span>🛏 {form.bedrooms} bed</span>}
                    {form.bathrooms && <span>🚿 {form.bathrooms} bath</span>}
                    {form.garages && <span>🚗 {form.garages} garage</span>}
                    {form.floorSize && <span>📐 {form.floorSize}m²</span>}
                  </div>
                  {form.description && <p className="text-sm line-clamp-3" style={{ color: '#6B7B6E' }}>{form.description}</p>}
                </div>
              </div>
            </div>
          )}

          {step === 10 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Choose a listing package</h2>
              <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>All packages include photo uploads, enquiry management and listing analytics.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { value: 'basic', label: 'Essential', price: 'R 495', period: '/ month', features: ['1 listing', 'Up to 10 photos', 'Standard placement', 'Enquiry management'], popular: false },
                  { value: 'premium', label: 'Premium', price: 'R 995', period: '/ month', features: ['1 listing', 'Up to 40 photos', 'Featured placement', 'Priority support', 'Performance analytics', 'Social media boost'], popular: true },
                  { value: 'elite', label: 'Elite', price: 'R 1 995', period: '/ month', features: ['1 listing', 'Unlimited photos', 'Top placement', '24/7 support', 'Video & virtual tour', 'Featured on home page', 'WhatsApp integration'], popular: false },
                ].map(pkg => (
                  <button
                    key={pkg.value}
                    onClick={() => update('package', pkg.value)}
                    className="relative rounded-[10px] border-2 p-5 text-left transition-all"
                    style={{
                      border: form.package === pkg.value ? '2px solid #1A3D2B' : pkg.popular ? '2px solid #C4714A' : '2px solid #D6D0C6',
                      background: form.package === pkg.value ? '#F5F1EB' : 'white',
                    }}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-semibold text-white" style={{ background: '#C4714A' }}>
                        Most popular
                      </span>
                    )}
                    <p className="font-semibold mb-1" style={{ color: '#1A2820' }}>{pkg.label}</p>
                    <p className="text-2xl font-bold mb-1" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{pkg.price}</p>
                    <p className="text-xs mb-4" style={{ color: '#9B9389' }}>{pkg.period}</p>
                    <ul className="space-y-1.5">
                      {pkg.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-xs" style={{ color: '#4A5D52' }}>
                          <span style={{ color: '#1A3D2B' }}>✓</span> {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 11 && (
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Review and submit</h2>
              <div className="space-y-3 mb-6">
                {[
                  { label: 'Listing type', value: form.listingType === 'sale' ? 'For sale' : 'To rent' },
                  { label: 'Property type', value: form.category },
                  { label: 'Address', value: [form.address, form.suburb, form.city, form.province].filter(Boolean).join(', ') || 'Not provided' },
                  { label: 'Price', value: form.price ? `R ${form.price}` : 'Not provided' },
                  { label: 'Package', value: form.package || 'Not selected' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between py-2 border-b border-[#EAE5DC]">
                    <span className="text-sm" style={{ color: '#9B9389' }}>{row.label}</span>
                    <span className="text-sm font-medium capitalize" style={{ color: '#1A2820' }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <label className="flex items-start gap-3 cursor-pointer mb-6">
                <input type="checkbox" className="mt-0.5" style={{ accentColor: '#1A3D2B' }} />
                <p className="text-xs" style={{ color: '#6B7B6E' }}>
                  I confirm that I am authorised to list this property and that all information provided is accurate and truthful. I agree to NESTA Property's <span className="underline" style={{ color: '#1A3D2B' }}>Terms of Service</span> and <span className="underline" style={{ color: '#1A3D2B' }}>Listing Policy</span>. I acknowledge that NESTA Property is not responsible for any errors in the listing information. POPIA compliance notice accepted.
                </p>
              </label>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-6 py-3 rounded-[8px] text-sm font-medium border transition-colors disabled:opacity-40"
            style={{ border: '1px solid #D6D0C6', color: '#4A5D52', background: 'white' }}
          >
            ← Back
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: '#9B9389' }}>Auto-saved</span>
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canProceed()}
                className="px-8 py-3 rounded-[8px] text-sm font-semibold text-white transition-all disabled:opacity-40"
                style={{ background: '#1A3D2B' }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="px-8 py-3 rounded-[8px] text-sm font-semibold text-white"
                style={{ background: '#1A3D2B' }}
              >
                Submit listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
