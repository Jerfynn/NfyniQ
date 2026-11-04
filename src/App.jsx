import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import ServicesPage from './components/ServicesPage';
import SolutionsPage from './components/SolutionsPage';
import AboutPage from './components/AboutPage';
import Contact from './components/Contact';
import ProductDetailModal from './components/ProductDetailModal';
import CommandPalette from './components/CommandPalette';
import { Downloads, Documentation } from './components/SubPages';
import { productsData } from './data/productsData';
import { Menu, X, Mail, Sun, Moon } from 'lucide-react';
import './App.css';
import './theme-polish.css';
import './corporate.css';
import brandMark from './assets/brand-mark.svg';

function App() {
  // Navigation tabs: 'home', 'products', 'services', 'solutions', 'downloads', 'documentation', 'about', 'contact'
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const initialTab = window.location.hash.replace('#', '');
      if (['home', 'products', 'services', 'solutions', 'downloads', 'documentation', 'about', 'contact'].includes(initialTab)) {
        return initialTab;
      }
    }
    return 'home';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Light / dark theme: starts from the saved choice, else the device setting
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C0C0E' : '#FFFFFF');
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('nfyniq-theme', next); } catch { /* storage unavailable */ }
  };

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleNav = (e) => {
      navigateTo(e.detail);
    };

    const handleHashAndPopState = (e) => {
      const hash = window.location.hash.replace('#', '') || 'home';
      const validTabs = ['home', 'products', 'services', 'solutions', 'downloads', 'documentation', 'about', 'contact'];
      if (validTabs.includes(hash)) {
        setActiveTab(hash);
      } else {
        setActiveTab('home');
      }
      setMobileMenuOpen(false);
      if (selectedProduct) {
        setSelectedProduct(null);
      }
    };

    window.addEventListener('nav-to-tab', handleNav);
    window.addEventListener('popstate', handleHashAndPopState);
    window.addEventListener('hashchange', handleHashAndPopState);

    return () => {
      window.removeEventListener('nav-to-tab', handleNav);
      window.removeEventListener('popstate', handleHashAndPopState);
      window.removeEventListener('hashchange', handleHashAndPopState);
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (mobileMenuOpen || selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, selectedProduct]);

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (window.location.hash !== '#' + tab) {
      window.history.pushState({ tab }, '', '#' + tab);
    }
    window.scrollTo({ top: 0 });
  };

  const handleSelectProductById = (prodId) => {
    const found = productsData.find(p => p.id === prodId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return (
          <ProductsPage 
            onSelectProduct={(prod) => setSelectedProduct(prod)} 
            onNavigateTab={navigateTo} 
          />
        );
      case 'services':
        return <ServicesPage onNavigateTab={navigateTo} />;
      case 'solutions':
        return (
          <SolutionsPage 
            onNavigateTab={navigateTo} 
            onSelectProductById={handleSelectProductById} 
          />
        );
      case 'downloads':
        return <Downloads />;
      case 'documentation':
        return <Documentation />;
      case 'about':
        return <AboutPage onNavigateTab={navigateTo} />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return (
          <HomePage 
            onNavigateTab={navigateTo} 
            onSelectProduct={(prod) => setSelectedProduct(prod)} 
          />
        );
    }
  };

  const NAV = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'documentation', label: 'Docs' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const go = (tab) => (e) => { e.preventDefault(); navigateTo(tab); };

  return (
    <div className="app-container">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="navbar">
        <a className="nav-brand" href="#home" onClick={go('home')} aria-label="NfyniQ home">
          <img src={brandMark} alt="" width="32" height="32" />
          <span className="nav-brand-text"><strong>NfyniQ</strong><small>Technologies</small></span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {NAV.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={go(item.id)}
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              aria-current={activeTab === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav className="mobile-menu" aria-label="Mobile">
          {NAV.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={go(item.id)}
              className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      <main className={`main-content ${activeTab === 'home' ? 'is-home' : ''}`} id="main">
        <div key={activeTab} className="page-transition-wrapper">
          {renderContent()}
        </div>
      </main>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onNavigateTab={navigateTo}
        />
      )}

      {/* Ctrl+K quick search */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigateTab={navigateTo}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
      />

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-col site-footer-about">
            <a className="nav-brand" href="#home" onClick={go('home')}>
              <img src={brandMark} alt="" width="28" height="28" />
              <span>NfyniQ Technologies</span>
            </a>
            <p>Desktop and mobile software for robotics, marine systems and teams, plus custom engineering services.</p>
          </div>
          <div className="site-footer-col">
            <h4>Products</h4>
            <ul>
              {productsData.map(prod => (
                <li key={prod.id}><button onClick={() => setSelectedProduct(prod)}>{prod.name}</button></li>
              ))}
            </ul>
          </div>
          <div className="site-footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#services" onClick={go('services')}>Services</a></li>
              <li><a href="#solutions" onClick={go('solutions')}>Solutions</a></li>
              <li><a href="#about" onClick={go('about')}>About Us</a></li>
              <li><a href="#contact" onClick={go('contact')}>Contact</a></li>
            </ul>
          </div>
          <div className="site-footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#downloads" onClick={go('downloads')}>Downloads</a></li>
              <li><a href="#documentation" onClick={go('documentation')}>Documentation</a></li>
              <li><a href="mailto:nfyniq@gmail.com"><Mail size={14} /> nfyniq@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} NfyniQ Technologies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
