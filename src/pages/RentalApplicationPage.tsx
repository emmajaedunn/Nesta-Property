import { useState } from 'react';
import { properties, agents } from '../data/mockData';

interface RentalApplicationPageProps {
  propertyId: string;
  onNavigate: (page: string) => void;
}

const steps = ['Personal details', 'Employment', 'Rental history', 'References', 'Documents', 'Consent', 'Review'];

export default function RentalApplicationPage({ propertyId, onNavigate }: RentalApplicationPageProps) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const property = properties.find(p => p.id === propertyId && p.isRental) ?? properties.find(p => p.isRental)!;
  const agent = agents.find(a => a.id === property?.agentId) ?? agents[3];

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    idNumber: '',
    dob: '',
    email: '',
    phone: '',
    currentAddress: '',
    employer: '',
    jobTitle: '',
    employmentType: '',
    monthlyIncome: '',
    payslipUploaded: false,
    previousAddress: '',
    previousLandlord: '',
    previousLandlordPhone: '',
    reasonForLeaving: '',
    ref1Name: '',
    ref1Phone: '',
    ref1Relation: '',
    ref2Name: '',
    ref2Phone: '',
    idUploaded: false,
    proofOfIncomeUploaded: false,
    bankStatementsUploaded: false,
    creditConsent: false,
    popiConsent: false,
    termsAccepted: false,
  });

  const update = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#F5F1EB' }}>
        <div className="max-w-md text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#EAE5DC' }}>
            <svg className="w-10 h-10" style={{ color: '#1A3D2B' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Application Submitted</h1>
          <p className="mb-2" style={{ color: '#4A5D52' }}>
            Your rental application for <strong>{property?.suburb}, {property?.city}</strong> has been received.
          </p>
          <p className="text-sm mb-2" style={{ color: '#6B7B6E' }}>
            The landlord and agent will review your application and respond within <strong>3 business days</strong>.
          </p>
          <p className="text-sm mb-8" style={{ color: '#9B9389' }}>Application reference: <strong>APP-{Math.random().toString(36).slice(2, 8).toUpperCase()}</strong></p>
          <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-4 mb-6 text-left">
            <p className="text-xs font-medium mb-2" style={{ color: '#6B7B6E' }}>What happens next?</p>
            {['Identity verification (1–2 days)', 'Credit & affordability check', 'Reference checks', 'Landlord decision', 'Lease signing if approved'].map((step, i) => (
              <div key={i} className="flex items-center gap-2 py-1.5 text-sm" style={{ color: '#4A5D52' }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ background: '#EAE5DC', color: '#1A3D2B' }}>{i + 1}</span>
                {step}
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => onNavigate('dashboard')} className="px-6 py-3 rounded-[8px] text-sm font-semibold text-white" style={{ background: '#1A3D2B' }}>
              Track application
            </button>
            <button onClick={() => onNavigate('search-rent')} className="px-6 py-3 rounded-[8px] text-sm font-medium border" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
              Browse more rentals
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Property reference */}
        {property && (
          <div className="bg-white rounded-[10px] border border-[#D6D0C6] p-4 mb-6 flex gap-4 items-center">
            <div className="w-20 h-14 rounded-[8px] overflow-hidden bg-[#EAE5DC] flex-shrink-0">
              <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm" style={{ color: '#1A2820' }}>{property.title}</p>
              <p className="text-sm" style={{ color: '#6B7B6E' }}>{property.suburb}, {property.city}</p>
            </div>
            <div className="text-right">
              <p className="font-bold" style={{ color: '#1A3D2B' }}>{property.priceDisplay}</p>
              <div className="flex items-center gap-1.5 justify-end mt-1">
                <img src={agent.photo} alt="" className="w-5 h-5 rounded-full object-cover" />
                <span className="text-xs" style={{ color: '#9B9389' }}>{agent.name}</span>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Rental Application</h1>
          <p style={{ color: '#6B7B6E' }}>Step {step + 1} of {steps.length} — {steps[step]}</p>
        </div>

        {/* Progress */}
        <div className="flex gap-1 mb-8">
          {steps.map((_, i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full transition-all" style={{ background: i <= step ? '#1A3D2B' : '#D6D0C6' }} />
          ))}
        </div>

        <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-8 mb-6">
          {/* Step 0: Personal details */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Personal information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>First name</label>
                    <input value={form.firstName} onChange={e => update('firstName', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Last name</label>
                    <input value={form.lastName} onChange={e => update('lastName', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>SA ID number</label>
                    <input value={form.idNumber} onChange={e => update('idNumber', e.target.value)} placeholder="13 digits"
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Date of birth</label>
                    <input type="date" value={form.dob} onChange={e => update('dob', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Email address</label>
                  <input type="email" value={form.email} onChange={e => update('email', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Phone number</label>
                  <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Current address</label>
                  <input value={form.currentAddress} onChange={e => update('currentAddress', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Employment */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Employment & income</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Employment type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Permanently employed', 'Self-employed', 'Contract'].map(t => (
                      <button key={t} onClick={() => update('employmentType', t)}
                        className="py-2.5 rounded-[8px] text-xs font-medium border transition-all"
                        style={{
                          border: form.employmentType === t ? '1px solid #1A3D2B' : '1px solid #D6D0C6',
                          background: form.employmentType === t ? '#F5F1EB' : 'white',
                          color: form.employmentType === t ? '#1A3D2B' : '#4A5D52',
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Employer / Company name</label>
                    <input value={form.employer} onChange={e => update('employer', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Job title</label>
                    <input value={form.jobTitle} onChange={e => update('jobTitle', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Gross monthly income (R)</label>
                  <input type="number" value={form.monthlyIncome} onChange={e => update('monthlyIncome', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  {property && form.monthlyIncome && (
                    <p className="text-xs mt-1" style={{ color: parseFloat(form.monthlyIncome) >= property.price * 3 ? '#1A3D2B' : '#C4714A' }}>
                      {parseFloat(form.monthlyIncome) >= property.price * 3
                        ? `✓ Your income meets the 3× rent guideline (${property.priceDisplay})`
                        : `⚠ Recommended income is 3× the monthly rent: R ${(property.price * 3).toLocaleString()}`
                      }
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Rental history */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Previous rental history</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Previous rental address</label>
                  <input value={form.previousAddress} onChange={e => update('previousAddress', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Previous landlord name</label>
                    <input value={form.previousLandlord} onChange={e => update('previousLandlord', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Landlord phone number</label>
                    <input type="tel" value={form.previousLandlordPhone} onChange={e => update('previousLandlordPhone', e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none" style={{ border: '1px solid #D6D0C6' }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Reason for leaving</label>
                  <textarea rows={3} value={form.reasonForLeaving} onChange={e => update('reasonForLeaving', e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none resize-none" style={{ border: '1px solid #D6D0C6' }} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: References */}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Personal references</h2>
              <p className="text-sm mb-5" style={{ color: '#6B7B6E' }}>Provide two references who are not family members and have known you for at least 2 years.</p>
              {[
                { prefix: 'ref1', label: 'Reference 1' },
                { prefix: 'ref2', label: 'Reference 2' },
              ].map(({ prefix, label }) => (
                <div key={prefix} className="mb-6 p-5 rounded-[10px]" style={{ background: '#F9F6F0' }}>
                  <p className="font-medium text-sm mb-4" style={{ color: '#1A2820' }}>{label}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Full name</label>
                      <input value={(form as unknown as Record<string, string>)[`${prefix}Name`]} onChange={e => update(`${prefix}Name`, e.target.value)}
                        className="w-full px-3 py-2.5 rounded-[8px] text-sm border outline-none bg-white" style={{ border: '1px solid #D6D0C6' }} />
                    </div>
                    <div>
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Phone number</label>
                      <input type="tel" value={(form as unknown as Record<string, string>)[`${prefix}Phone`]} onChange={e => update(`${prefix}Phone`, e.target.value)}
                        className="w-full px-3 py-2.5 rounded-[8px] text-sm border outline-none bg-white" style={{ border: '1px solid #D6D0C6' }} />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Relationship to you</label>
                      <select value={(form as unknown as Record<string, string>)[`${prefix}Relation`]} onChange={e => update(`${prefix}Relation`, e.target.value)}
                        className="w-full px-3 py-2.5 rounded-[8px] text-sm border outline-none bg-white" style={{ border: '1px solid #D6D0C6', color: '#4A5D52' }}>
                        <option value="">Select relationship</option>
                        <option>Former employer</option>
                        <option>Colleague / professional</option>
                        <option>Friend (non-family)</option>
                        <option>Community leader</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 4: Documents */}
          {step === 4 && (
            <div>
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Supporting documents</h2>
              <p className="text-sm mb-6" style={{ color: '#6B7B6E' }}>Upload clear copies of the following documents. All documents are encrypted and handled in accordance with POPIA.</p>
              <div className="space-y-4">
                {[
                  { key: 'idUploaded', label: 'South African ID document or passport', required: true },
                  { key: 'proofOfIncomeUploaded', label: 'Latest 3 payslips or proof of income', required: true },
                  { key: 'bankStatementsUploaded', label: 'Last 3 months bank statements', required: true },
                  { key: 'payslipUploaded', label: 'Employment confirmation letter', required: false },
                ].map(doc => (
                  <div key={doc.key} className="flex items-center justify-between p-4 rounded-[10px] border" style={{ border: '1px solid #D6D0C6', background: (form as unknown as Record<string, boolean>)[doc.key] ? '#F5F1EB' : 'white' }}>
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#1A2820' }}>
                        {doc.label} {doc.required && <span style={{ color: '#C4714A' }}>*</span>}
                      </p>
                      {(form as unknown as Record<string, boolean>)[doc.key] && <p className="text-xs" style={{ color: '#1A3D2B' }}>✓ Uploaded</p>}
                    </div>
                    <button
                      onClick={() => update(doc.key, !(form as unknown as Record<string, boolean>)[doc.key])}
                      className="px-4 py-2 rounded-[8px] text-xs font-medium transition-all"
                      style={{
                        background: (form as unknown as Record<string, boolean>)[doc.key] ? '#EAE5DC' : '#1A3D2B',
                        color: (form as unknown as Record<string, boolean>)[doc.key] ? '#1A3D2B' : 'white',
                      }}
                    >
                      {(form as unknown as Record<string, boolean>)[doc.key] ? 'Replace' : 'Upload'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Consent */}
          {step === 5 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Consent & declarations</h2>
              <div className="space-y-4">
                {[
                  { key: 'creditConsent', label: 'Credit and affordability check', desc: 'I consent to the landlord or their appointed agent conducting a credit check and affordability assessment through a registered credit bureau in accordance with the National Credit Act (NCA).' },
                  { key: 'popiConsent', label: 'POPIA consent', desc: 'I consent to the collection, storage and processing of my personal information by NESTA Property and the landlord for the purpose of this rental application, in accordance with the Protection of Personal Information Act (POPIA) 4 of 2013.' },
                  { key: 'termsAccepted', label: 'Terms and accuracy declaration', desc: 'I declare that all information provided in this application is true and accurate. I understand that providing false information may result in immediate rejection of this application or termination of any lease.' },
                ].map(consent => (
                  <label key={consent.key} className="flex items-start gap-4 p-5 rounded-[10px] border cursor-pointer transition-all"
                    style={{
                      border: (form as unknown as Record<string, boolean>)[consent.key] ? '1px solid #1A3D2B' : '1px solid #D6D0C6',
                      background: (form as unknown as Record<string, boolean>)[consent.key] ? '#F5F1EB' : 'white',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={(form as unknown as Record<string, boolean>)[consent.key]}
                      onChange={e => update(consent.key, e.target.checked)}
                      className="mt-0.5 flex-shrink-0"
                      style={{ accentColor: '#1A3D2B', width: '16px', height: '16px' }}
                    />
                    <div>
                      <p className="font-medium text-sm mb-1" style={{ color: '#1A2820' }}>{consent.label}</p>
                      <p className="text-xs leading-relaxed" style={{ color: '#6B7B6E' }}>{consent.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div>
              <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Review your application</h2>
              <div className="space-y-3">
                {[
                  { label: 'Applicant', value: [form.firstName, form.lastName].filter(Boolean).join(' ') || 'Not provided' },
                  { label: 'ID number', value: form.idNumber ? `${form.idNumber.slice(0, 3)}****${form.idNumber.slice(-4)}` : 'Not provided' },
                  { label: 'Email', value: form.email || 'Not provided' },
                  { label: 'Phone', value: form.phone || 'Not provided' },
                  { label: 'Employer', value: form.employer || 'Not provided' },
                  { label: 'Monthly income', value: form.monthlyIncome ? `R ${parseInt(form.monthlyIncome).toLocaleString()}` : 'Not provided' },
                  { label: 'Documents', value: `${[form.idUploaded, form.proofOfIncomeUploaded, form.bankStatementsUploaded].filter(Boolean).length}/3 required documents uploaded` },
                  { label: 'Consents', value: `${[form.creditConsent, form.popiConsent, form.termsAccepted].filter(Boolean).length}/3 completed` },
                ].map(row => (
                  <div key={row.label} className="flex justify-between py-2.5 border-b" style={{ borderColor: '#EAE5DC' }}>
                    <span className="text-sm" style={{ color: '#9B9389' }}>{row.label}</span>
                    <span className="text-sm font-medium" style={{ color: '#1A2820' }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-[8px]" style={{ background: '#F9F6F0', border: '1px solid #EAE5DC' }}>
                <p className="text-xs" style={{ color: '#6B7B6E' }}>
                  By submitting this application you confirm that all information is accurate and that you have read and agreed to all consent declarations. Your information will be handled in accordance with POPIA.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-6 py-3 rounded-[8px] text-sm font-medium border disabled:opacity-40"
            style={{ border: '1px solid #D6D0C6', color: '#4A5D52', background: 'white' }}
          >
            ← Back
          </button>
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="px-8 py-3 rounded-[8px] text-sm font-semibold text-white"
              style={{ background: '#1A3D2B' }}
            >
              Continue →
            </button>
          ) : (
            <button
              onClick={() => setSubmitted(true)}
              disabled={!form.creditConsent || !form.popiConsent || !form.termsAccepted}
              className="px-8 py-3 rounded-[8px] text-sm font-semibold text-white disabled:opacity-40"
              style={{ background: '#1A3D2B' }}
            >
              Submit application
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
