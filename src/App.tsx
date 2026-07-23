import { useState } from 'react';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import PropertyPage from './pages/PropertyPage';
import SellPage from './pages/SellPage';
import DashboardPage from './pages/DashboardPage';
import AgentProfilePage from './pages/AgentProfilePage';
import DevelopmentPage from './pages/DevelopmentPage';
import BondCalculatorPage from './pages/BondCalculatorPage';
import RentalApplicationPage from './pages/RentalApplicationPage';

export type Page =
  | 'home'
  | 'search-buy'
  | 'search-rent'
  | 'search-commercial'
  | 'property'
  | 'sell'
  | 'dashboard'
  | 'agent-profile'
  | 'development'
  | 'calculator'
  | 'rental-application';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('p1');

  const navigate = (target: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPage(target as Page);
  };

  const viewProperty = (id: string) => {
    setSelectedPropertyId(id);
    navigate('property');
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'search-buy':
        return <SearchPage mode="buy" onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'search-rent':
        return <SearchPage mode="rent" onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'search-commercial':
        return <SearchPage mode="commercial" onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'property':
        return <PropertyPage propertyId={selectedPropertyId} onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'sell':
        return <SellPage onNavigate={navigate} />;
      case 'dashboard':
        return <DashboardPage onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'agent-profile':
        return <AgentProfilePage onNavigate={navigate} onViewProperty={viewProperty} />;
      case 'development':
        return <DevelopmentPage onNavigate={navigate} />;
      case 'calculator':
        return <BondCalculatorPage onNavigate={navigate} />;
      case 'rental-application':
        return <RentalApplicationPage propertyId={selectedPropertyId} onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} onViewProperty={viewProperty} />;
    }
  };

  const noFooterPages: Page[] = [];
  const showFooter = !noFooterPages.includes(page);

  return (
    <div style={{ background: '#F5F1EB', minHeight: '100vh' }}>
      <NavBar currentPage={page} onNavigate={navigate} />
      <main>{renderPage()}</main>
      {showFooter && <Footer onNavigate={navigate} />}
    </div>
  );
}
