import React, { useState } from 'react';
import { Menu, X, Phone, Mail, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'chi-siamo', label: 'Chi Siamo' },
    { id: 'servizi', label: 'Servizi' },
    { id: 'parco-macchine', label: 'Parco Macchine' },
    { id: 'galleria', label: 'Galleria' },
    { id: 'contatti', label: 'Contatti' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      {/* Top Bar for fast contact */}
      <div className="bg-slate-100 py-1.5 px-4 text-xs text-slate-700 border-b border-slate-200 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-red-700 transition-colors shrink-0">
              <Phone className="w-3.5 h-3.5 text-red-600" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-1.5 hover:text-red-700 transition-colors min-w-0">
              <Mail className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span className="truncate">{COMPANY_INFO.email}</span>
            </a>
          </div>
          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-red-700 transition-colors truncate"
          >
            {COMPANY_INFO.address}, {COMPANY_INFO.city} ({COMPANY_INFO.province})
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-3">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Ferraris Meccanica - Torna alla home"
          >
            <img
              src="logo.jpg"
              alt="Ferraris Meccanica Logo"
              className="h-11 sm:h-14 w-auto max-w-[150px] sm:max-w-[220px] object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contatti')}
              className="ml-4 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-md shadow-red-900/20 transition-all flex items-center gap-1.5"
            >
              <span>Richiedi Preventivo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-red-50 text-red-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contatti')}
            className="w-full mt-4 px-4 py-3 rounded-lg text-center font-bold text-white bg-red-600 hover:bg-red-700 shadow-md transition-colors"
          >
            Richiedi Preventivo
          </button>
        </div>
      )}
    </header>
  );
};
