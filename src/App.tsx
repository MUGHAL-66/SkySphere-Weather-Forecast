import { useState } from 'react';
import { Navbar } from './components/navbar';
import { HeroSection } from './components/hero-section';
import { WeatherDashboard } from './components/weather-dashboard';
import { FavoritesPage } from './components/favorites-page';
import { ChartsAnalysis } from './components/charts-analysis';
import { AboutContact } from './components/about-contact';
import { AuthForms } from './components/auth-forms';
import { Footer } from './components/footer';

type PageType = 'home' | 'dashboard' | 'favorites' | 'charts' | 'about' | 'contact' | 'login' | 'signup';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [user, setUser] = useState<User | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
  };

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HeroSection onNavigate={handleNavigate} />;
      case 'dashboard':
        return <WeatherDashboard />;
      case 'favorites':
        return <FavoritesPage />;
      case 'charts':
        return <ChartsAnalysis />;
      case 'about':
        return <AboutContact currentPage="about" />;
      case 'contact':
        return <AboutContact currentPage="contact" />;
      case 'login':
        return (
          <AuthForms
            mode="login"
            onSwitchMode={(mode) => setCurrentPage(mode)}
            onSuccess={handleAuthSuccess}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'signup':
        return (
          <AuthForms
            mode="signup"
            onSwitchMode={(mode) => setCurrentPage(mode)}
            onSuccess={handleAuthSuccess}
            onBack={() => setCurrentPage('home')}
          />
        );
      default:
        return <HeroSection onNavigate={handleNavigate} />;
    }
  };

  const isAuthPage = currentPage === 'login' || currentPage === 'signup';

  return (
    <div className="min-h-screen bg-background font-opensans">
      {!isAuthPage && (
        <Navbar 
          currentPage={currentPage} 
          onNavigate={handleNavigate} 
          user={user}
          onLogout={handleLogout}
        />
      )}
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      {!isAuthPage && <Footer />}
    </div>
  );
}