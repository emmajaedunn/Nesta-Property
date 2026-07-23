import { useState } from 'react';

interface BondCalculatorPageProps {
  onNavigate: (page: string) => void;
}

const tabs = ['Bond repayment', 'Affordability', 'Transfer costs', 'Transfer duty', 'Rent vs Buy'];

export default function BondCalculatorPage({ onNavigate }: BondCalculatorPageProps) {
  const [activeTab, setActiveTab] = useState('Bond repayment');

  // Bond calculator state
  const [purchasePrice, setPurchasePrice] = useState('3250000');
  const [deposit, setDeposit] = useState('650000');
  const [interestRate, setInterestRate] = useState('11.25');
  const [loanTerm, setLoanTerm] = useState('20');

  // Affordability state
  const [grossIncome, setGrossIncome] = useState('80000');
  const [monthlyExpenses, setMonthlyExpenses] = useState('15000');
  const [existingDebt, setExistingDebt] = useState('5000');

  // Transfer state
  const [transferPrice, setTransferPrice] = useState('3250000');

  // Rent vs buy
  const [rentAmount, setRentAmount] = useState('18500');
  const [buyPrice, setBuyPrice] = useState('3000000');
  const [appreciation, setAppreciation] = useState('6');

  const loanAmount = Math.max(0, parseFloat(purchasePrice || '0') - parseFloat(deposit || '0'));
  const r = parseFloat(interestRate) / 100 / 12;
  const n = parseFloat(loanTerm) * 12;
  const monthlyRepayment = loanAmount > 0 && r > 0 ? (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : 0;
  const totalRepaid = monthlyRepayment * n;
  const totalInterest = totalRepaid - loanAmount;

  const maxAffordable = () => {
    const disposable = parseFloat(grossIncome || '0') * 0.28 - parseFloat(existingDebt || '0');
    const n20 = 20 * 12;
    const r20 = parseFloat(interestRate) / 100 / 12;
    return disposable > 0 ? (disposable * (Math.pow(1 + r20, n20) - 1)) / (r20 * Math.pow(1 + r20, n20)) : 0;
  };

  const transferDuty = (price: number) => {
    if (price <= 1100000) return 0;
    if (price <= 1512500) return (price - 1100000) * 0.03;
    if (price <= 2117500) return 12375 + (price - 1512500) * 0.06;
    if (price <= 2722500) return 48675 + (price - 2117500) * 0.08;
    if (price <= 12100000) return 97475 + (price - 2722500) * 0.11;
    return 1128600 + (price - 12100000) * 0.13;
  };

  const p = parseFloat(transferPrice || '0');
  const duty = transferDuty(p);
  const conveyancingFee = Math.min(Math.max(p * 0.012, 12000), 85000);
  const bondRegFee = loanAmount * 0.01;
  const deedsOffice = 2500;
  const totalTransfer = duty + conveyancingFee + deedsOffice;

  const formatR = (n: number) => `R ${Math.round(n).toLocaleString('en-ZA')}`;

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest font-medium mb-2" style={{ color: '#C4714A' }}>Financial planning tools</p>
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2820' }}>Property Calculators</h1>
          <p style={{ color: '#6B7B6E' }}>South African bond, transfer cost and affordability tools. All estimates only — consult a bond originator for formal assessment.</p>
        </div>

        {/* Tab nav */}
        <div className="flex gap-1 border-b border-[#D6D0C6] mb-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors"
              style={{
                color: activeTab === tab ? '#1A3D2B' : '#6B7B6E',
                borderBottom: activeTab === tab ? '2px solid #1A3D2B' : '2px solid transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bond repayment */}
        {activeTab === 'Bond repayment' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#D6D0C6] p-6">
              <h2 className="font-semibold mb-5" style={{ color: '#1A2820' }}>Bond repayment calculator</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Purchase price (R)</label>
                  <input type="number" value={purchasePrice} onChange={e => setPurchasePrice(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Deposit (R)</label>
                  <input type="number" value={deposit} onChange={e => setDeposit(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                  <p className="text-xs mt-1" style={{ color: '#9B9389' }}>
                    {purchasePrice ? `${Math.round((parseFloat(deposit || '0') / parseFloat(purchasePrice)) * 100)}% deposit · Loan: ${formatR(loanAmount)}` : ''}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>
                    Interest rate (%) — Current prime: 11.75%
                  </label>
                  <input type="number" step="0.25" value={interestRate} onChange={e => setInterestRate(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Loan term</label>
                  <div className="flex gap-2">
                    {[10, 15, 20, 25, 30].map(y => (
                      <button
                        key={y}
                        onClick={() => setLoanTerm(String(y))}
                        className="flex-1 py-2 rounded-[8px] text-sm font-medium transition-all"
                        style={{
                          background: loanTerm === String(y) ? '#1A3D2B' : '#F9F6F0',
                          color: loanTerm === String(y) ? 'white' : '#4A5D52',
                          border: loanTerm === String(y) ? 'none' : '1px solid #D6D0C6',
                        }}
                      >
                        {y}yr
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-6">
                <p className="text-xs mb-1" style={{ color: '#9B9389' }}>Monthly repayment</p>
                <p className="text-4xl font-bold mb-3" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>
                  {formatR(monthlyRepayment)}
                </p>
                <div className="space-y-2 border-t border-[#EAE5DC] pt-3">
                  {[
                    { label: 'Loan amount', value: formatR(loanAmount) },
                    { label: 'Total repaid', value: formatR(totalRepaid) },
                    { label: 'Total interest', value: formatR(totalInterest) },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span style={{ color: '#9B9389' }}>{row.label}</span>
                      <span className="font-medium" style={{ color: '#1A2820' }}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interest vs principal visual */}
              <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-5">
                <p className="text-xs font-medium mb-3" style={{ color: '#6B7B6E' }}>Total cost breakdown</p>
                <div className="flex h-4 rounded-full overflow-hidden mb-2">
                  <div className="h-full transition-all" style={{ width: `${(loanAmount / totalRepaid) * 100}%`, background: '#1A3D2B' }} />
                  <div className="h-full flex-1" style={{ background: '#C4714A' }} />
                </div>
                <div className="flex gap-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full inline-block" style={{ background: '#1A3D2B' }} />Principal {Math.round((loanAmount / totalRepaid) * 100)}%</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full inline-block" style={{ background: '#C4714A' }} />Interest {Math.round((totalInterest / totalRepaid) * 100)}%</span>
                </div>
              </div>

              <button onClick={() => onNavigate('search-buy')} className="px-5 py-3 rounded-[8px] text-sm font-semibold text-white text-center" style={{ background: '#1A3D2B' }}>
                Browse properties in this range →
              </button>
            </div>
          </div>
        )}

        {/* Affordability */}
        {activeTab === 'Affordability' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#D6D0C6] p-6">
              <h2 className="font-semibold mb-5" style={{ color: '#1A2820' }}>Affordability calculator</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Gross monthly income (R)</label>
                  <input type="number" value={grossIncome} onChange={e => setGrossIncome(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Monthly living expenses (R)</label>
                  <input type="number" value={monthlyExpenses} onChange={e => setMonthlyExpenses(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Existing monthly debt repayments (R)</label>
                  <input type="number" value={existingDebt} onChange={e => setExistingDebt(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-6">
                <p className="text-xs mb-1" style={{ color: '#9B9389' }}>Maximum affordable home</p>
                <p className="text-4xl font-bold mb-1" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{formatR(maxAffordable())}</p>
                <p className="text-xs mb-4" style={{ color: '#9B9389' }}>Based on 28% debt-to-income ratio over 20 years</p>
                <div className="space-y-2 border-t border-[#EAE5DC] pt-4">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#9B9389' }}>Max monthly bond</span>
                    <span className="font-medium" style={{ color: '#1A2820' }}>{formatR(parseFloat(grossIncome || '0') * 0.28 - parseFloat(existingDebt || '0'))}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#9B9389' }}>Recommended deposit (10%)</span>
                    <span className="font-medium" style={{ color: '#1A2820' }}>{formatR(maxAffordable() * 0.1)}</span>
                  </div>
                </div>
                <div className="mt-4 p-3 rounded-[8px] text-xs" style={{ background: '#F9F6F0', color: '#6B7B6E' }}>
                  This is a guideline estimate. Banks assess credit score, employment history and other factors when approving home loans.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transfer costs */}
        {activeTab === 'Transfer costs' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#D6D0C6] p-6">
              <h2 className="font-semibold mb-5" style={{ color: '#1A2820' }}>Transfer cost estimator</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: '#6B7B6E' }}>Purchase price (R)</label>
                  <input type="number" value={transferPrice} onChange={e => setTransferPrice(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] text-sm border outline-none"
                    style={{ border: '1px solid #D6D0C6' }}
                  />
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { label: 'Transfer duty (SARS)', value: duty, note: 'Payable to SARS. First R1.1m is exempt.' },
                  { label: 'Conveyancing fees (est.)', value: conveyancingFee, note: 'Attorney fees for property transfer' },
                  { label: 'Deeds office fee', value: deedsOffice, note: 'Lodgement and registration fee' },
                  { label: 'Bond registration (est.)', value: bondRegFee, note: 'If registering a bond' },
                ].map(row => (
                  <div key={row.label} className="flex items-start justify-between p-3 rounded-[8px]" style={{ background: '#F9F6F0' }}>
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#1A2820' }}>{row.label}</p>
                      <p className="text-xs" style={{ color: '#9B9389' }}>{row.note}</p>
                    </div>
                    <p className="font-semibold text-sm" style={{ color: '#1A3D2B' }}>{formatR(row.value)}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-6">
                <p className="text-xs mb-1" style={{ color: '#9B9389' }}>Estimated transfer costs</p>
                <p className="text-4xl font-bold mb-1" style={{ color: '#1A3D2B', fontFamily: 'Playfair Display, serif' }}>{formatR(totalTransfer + bondRegFee)}</p>
                <p className="text-xs mb-4" style={{ color: '#9B9389' }}>Excluding bond registration</p>
                <div className="mt-4 p-3 rounded-[8px] text-xs" style={{ background: '#FEF3C7', color: '#92400E' }}>
                  ⚠ Transfer duty rates are set by the South African Revenue Service (SARS) and are subject to change. Always confirm with a qualified conveyancer. E&OE.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transfer duty table */}
        {activeTab === 'Transfer duty' && (
          <div className="bg-white rounded-[12px] border border-[#D6D0C6] overflow-hidden">
            <div className="p-6 border-b border-[#EAE5DC]">
              <h2 className="font-semibold mb-1" style={{ color: '#1A2820' }}>2024/2025 Transfer Duty Table</h2>
              <p className="text-sm" style={{ color: '#6B7B6E' }}>Rates as set by SARS. Applies to natural persons purchasing residential property.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: '#F9F6F0' }}>
                    <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#6B7B6E' }}>Property value</th>
                    <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#6B7B6E' }}>Rate</th>
                    <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#6B7B6E' }}>Base amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { range: 'R 0 – R 1 100 000', rate: '0%', base: 'Exempt' },
                    { range: 'R 1 100 001 – R 1 512 500', rate: '3%', base: 'of value above R1 100 000' },
                    { range: 'R 1 512 501 – R 2 117 500', rate: '6%', base: 'R12 375 + 6% of amount above R1 512 500' },
                    { range: 'R 2 117 501 – R 2 722 500', rate: '8%', base: 'R48 675 + 8% of amount above R2 117 500' },
                    { range: 'R 2 722 501 – R 12 100 000', rate: '11%', base: 'R97 475 + 11% of amount above R2 722 500' },
                    { range: 'Above R 12 100 000', rate: '13%', base: 'R1 128 600 + 13% of amount above R12 100 000' },
                  ].map((row, i) => (
                    <tr key={i} className="border-t" style={{ borderColor: '#EAE5DC' }}>
                      <td className="px-5 py-3 font-medium" style={{ color: '#1A2820' }}>{row.range}</td>
                      <td className="px-5 py-3 font-bold" style={{ color: '#1A3D2B' }}>{row.rate}</td>
                      <td className="px-5 py-3" style={{ color: '#4A5D52' }}>{row.base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Rent vs buy */}
        {activeTab === 'Rent vs Buy' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#D6D0C6] p-6">
              <h2 className="font-semibold mb-5" style={{ color: '#1A2820' }}>Rent vs Buy comparison</h2>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="font-medium text-sm mb-3" style={{ color: '#1A2820' }}>If you rent</p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Monthly rent (R)</label>
                      <input type="number" value={rentAmount} onChange={e => setRentAmount(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6' }}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="font-medium text-sm mb-3" style={{ color: '#1A2820' }}>If you buy</p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Purchase price (R)</label>
                      <input type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6' }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium block mb-1" style={{ color: '#6B7B6E' }}>Expected appreciation (%/yr)</label>
                      <input type="number" value={appreciation} onChange={e => setAppreciation(e.target.value)}
                        className="w-full px-3 py-2 rounded-[8px] text-sm border outline-none"
                        style={{ border: '1px solid #D6D0C6' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[5, 10, 15, 20].map(yr => {
                  const totalRent = parseFloat(rentAmount || '0') * 12 * yr;
                  const appreciation10yr = parseFloat(buyPrice || '0') * (Math.pow(1 + parseFloat(appreciation || '0') / 100, yr) - 1);
                  const equity = appreciation10yr;
                  return (
                    <div key={yr} className="p-4 rounded-[8px]" style={{ background: '#F9F6F0' }}>
                      <p className="text-xs font-medium mb-2" style={{ color: '#6B7B6E' }}>After {yr} years</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#9B9389' }}>Total rent paid</span>
                          <span className="font-medium" style={{ color: '#C4714A' }}>{formatR(totalRent)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#9B9389' }}>Property equity gain</span>
                          <span className="font-medium" style={{ color: '#1A3D2B' }}>{formatR(equity)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[12px] border border-[#D6D0C6] p-5">
                <p className="font-semibold mb-3" style={{ color: '#1A2820' }}>Key considerations</p>
                <div className="space-y-3">
                  {[
                    { pro: 'Owning', point: 'Build equity over time instead of paying rent', icon: '✓', color: '#1A3D2B' },
                    { pro: 'Owning', point: 'Hedge against rising rental costs', icon: '✓', color: '#1A3D2B' },
                    { pro: 'Renting', point: 'Greater flexibility to relocate', icon: '○', color: '#C4714A' },
                    { pro: 'Renting', point: 'No transfer, maintenance or rates costs', icon: '○', color: '#C4714A' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 text-sm font-bold" style={{ color: item.color }}>{item.icon}</span>
                      <p className="text-xs" style={{ color: '#4A5D52' }}><strong style={{ color: '#1A2820' }}>{item.pro}:</strong> {item.point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-[8px] border" style={{ borderColor: '#D6D0C6', background: '#F9F6F0' }}>
          <p className="text-xs" style={{ color: '#9B9389' }}>
            <strong style={{ color: '#6B7B6E' }}>Disclaimer:</strong> All calculations are estimates based on the inputs provided and current South African lending rates. They do not constitute financial advice. Bond approval is subject to bank assessment, credit history and income verification. Transfer costs are approximate and should be confirmed with a licensed conveyancing attorney. Interest rates used are based on current prime lending rate. NESTA Property accepts no liability for decisions made based on these estimates. E&OE.
          </p>
        </div>
      </div>
    </div>
  );
}
