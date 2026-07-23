interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ background: '#1A3D2B', color: '#C8D9CE' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-[8px] flex items-center justify-center" style={{ background: '#C4714A' }}>
                <span className="text-white text-xs font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>N</span>
              </div>
              <span className="text-lg font-semibold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                NESTA <span className="font-light opacity-70">Property</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed opacity-70 mb-4 max-w-xs">
              South Africa's premium property marketplace. Buy, rent, sell and list with confidence.
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <span className="text-xs font-medium text-white uppercase">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Buy & Rent */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Property</h4>
            <ul className="space-y-2">
              {['Buy a home', 'Rent a home', 'New developments', 'Commercial', 'Vacant land', 'Farms & smallholdings'].map(item => (
                <li key={item}>
                  <button onClick={() => onNavigate('search-buy')} className="text-sm opacity-60 hover:opacity-100 transition-opacity text-left">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Popular Areas</h4>
            <ul className="space-y-2">
              {['Cape Town', 'Johannesburg', 'Pretoria', 'Durban', 'Stellenbosch', 'Umhlanga', 'Garden Route', 'Gqeberha'].map(item => (
                <li key={item}>
                  <button className="text-sm opacity-60 hover:opacity-100 transition-opacity text-left">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Tools</h4>
            <ul className="space-y-2">
              {[
                { label: 'Bond calculator', page: 'calculator' },
                { label: 'Affordability', page: 'calculator' },
                { label: 'Home valuation', page: 'sell' },
                { label: 'Transfer costs', page: 'calculator' },
                { label: 'List a property', page: 'sell' },
                { label: 'Find an agent', page: 'agent-profile' },
              ].map(item => (
                <li key={item.label}>
                  <button onClick={() => onNavigate(item.page)} className="text-sm opacity-60 hover:opacity-100 transition-opacity text-left">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Company</h4>
            <ul className="space-y-2">
              {['About NESTA', 'Careers', 'Press', 'Blog & Advice', 'Contact us', 'Help centre', 'Fraud awareness'].map(item => (
                <li key={item}>
                  <button className="text-sm opacity-60 hover:opacity-100 transition-opacity text-left">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t py-8 mb-8" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h4 className="text-white font-semibold mb-1">Get property alerts in your inbox</h4>
              <p className="text-sm opacity-60">Be first to know about new listings in your area.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-64 px-4 py-2.5 rounded-[8px] text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <button className="px-5 py-2.5 rounded-[8px] text-sm font-semibold transition-colors"
                style={{ background: '#C4714A', color: 'white' }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* App downloads + legal */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
              <span className="text-base">🍎</span> App Store
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
              <span className="text-base">▶</span> Google Play
            </button>
          </div>
          <div className="flex flex-wrap gap-4 text-xs opacity-50">
            <span>© 2025 NESTA Property (Pty) Ltd</span>
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Use</a>
            <a href="#" className="hover:opacity-100 transition-opacity">POPIA</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Cookie Settings</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Fraud Reporting</a>
          </div>
        </div>
      </div>

      {/* PPRA disclaimer */}
      <div className="border-t py-4 px-4" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)' }}>
        <p className="max-w-7xl mx-auto text-xs opacity-40 text-center">
          NESTA Property is registered with the PPRA. All agents operating on this platform are required to hold valid Fidelity Fund Certificates. Property prices and financial estimates are indicative only. E&OE.
        </p>
      </div>
    </footer>
  );
}
