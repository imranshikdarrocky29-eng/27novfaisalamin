import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DOCTOR_INFO } from '../data/initialData';
import { DOCTOR_TREATMENTS_CATALOG } from '../data/treatmentsCatalog';
import { 
  Calendar, 
  ShieldCheck, 
  User,
  Menu, 
  X, 
  Activity, 
  PhoneCall, 
  Stethoscope,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    role,
    activeView, 
    setActiveView, 
    selectedServiceId,
    openServiceDetail,
    setShowBookingModal,
    setShowRoleModal
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (view: 'portfolio' | 'guides', hash: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    if (hash && view === 'portfolio') {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromMenu = (serviceId: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    openServiceDetail(serviceId);
  };

  const getRoleBadge = () => {
    switch (role) {
      case 'doctor':
        return { label: 'Surgeon', color: 'bg-emerald-500/20 text-emerald-100 border-emerald-400/50' };
      case 'admin':
        return { label: 'Admin', color: 'bg-amber-500/20 text-amber-100 border-amber-400/50' };
      default:
        return { label: 'Patient', color: 'bg-sky-500/20 text-sky-100 border-sky-400/50' };
    }
  };

  const roleBadge = getRoleBadge();

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-teal-50/95 via-cyan-50/95 to-sky-50/95 backdrop-blur-md border-b-2 border-teal-200 shadow-sm">
      {/* Top micro bar: BMDC REG A-48557 + Patient Portal + Hotline + Portal Switcher */}
      <div className="bg-gradient-to-r from-[#073b4c] via-[#0b4f6c] to-[#0f766e] text-white text-xs py-1.5 px-3 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-wide text-amber-300 bg-white/10 px-2 py-0.5 rounded border border-amber-300/30 text-[11px] sm:text-xs whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>BMDC REG: {DOCTOR_INFO.bmdcRegNumber}</span>
            </span>
            <span className="hidden md:inline-block text-teal-200/50">|</span>
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className="hidden md:flex items-center gap-1.5 text-teal-50 hover:text-amber-200 font-medium transition-colors cursor-pointer"
            >
              <span>Patient Portal</span>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a 
              href={`tel:${DOCTOR_INFO.emergencyTraumaHotline.replace(/\s+/g, '')}`}
              className="flex items-center gap-1 text-amber-100 hover:text-white transition-colors font-semibold text-[11px] sm:text-xs whitespace-nowrap"
            >
              <PhoneCall className="w-3 h-3 text-amber-300 shrink-0" />
              <span className="hidden xs:inline">Hotline:</span>
              <span className="font-mono">{DOCTOR_INFO.emergencyTraumaHotline}</span>
            </a>

            <button
              type="button"
              onClick={() => setShowRoleModal(true)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] border font-medium transition-all cursor-pointer whitespace-nowrap ${roleBadge.color}`}
              title="Open Patient, Doctor & Admin Portal"
            >
              <User className="w-3 h-3 shrink-0" />
              <span>{roleBadge.label} Portal</span>
              <span className="text-[10px] underline ml-0.5 hidden sm:inline">Switch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation (3-zone Top Bar Contract) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-8 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <button 
            onClick={() => { setActiveView('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-600 to-sky-700 flex items-center justify-center text-white shadow-sm group-hover:from-teal-500 group-hover:to-sky-600 transition-all shrink-0">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight truncate">
                {DOCTOR_INFO.shortTitle}
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-teal-700 tracking-wide truncate">
                Orthopedic Spine &amp; Trauma Surgeon
              </div>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links with Treatment & Service Submenu */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => handleNavClick('portfolio', '#hero')}
            className={`hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
              activeView === 'portfolio' ? 'text-teal-700 font-semibold' : ''
            }`}
          >
            Overview
          </button>

          {/* Treatment & Service Dropdown Submenu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              aria-expanded={servicesDropdownOpen}
              className={`inline-flex items-center gap-1 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                activeView === 'service_detail' ? 'text-teal-700 font-semibold' : ''
              }`}
            >
              <span>Treatment &amp; Service</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? 'rotate-180 text-teal-700' : ''
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 z-50">
                <div className="w-[560px] bg-white rounded-2xl border border-teal-200 shadow-2xl p-3.5">
                  <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-slate-100">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                      Specialized Orthopedic &amp; Spine Services
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNavClick('portfolio', '#specialties')}
                      className="text-xs font-semibold text-sky-700 hover:text-teal-800 cursor-pointer"
                    >
                      View All Overview →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
                    {DOCTOR_TREATMENTS_CATALOG.map((srv) => {
                      const isActive = activeView === 'service_detail' && selectedServiceId === srv.id;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => handleSelectServiceFromMenu(srv.id)}
                          className={`flex items-center gap-2.5 p-2 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-teal-600 text-white shadow-xs'
                              : 'hover:bg-teal-50/90 text-slate-800'
                          }`}
                        >
                          <img
                            src={srv.miniImage}
                            alt={srv.shortMenuLabel}
                            className="w-9 h-9 rounded-lg object-cover shrink-0 border border-slate-200/80"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0 flex-1">
                            <div className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-slate-900'}`}>
                              {srv.shortMenuLabel}
                            </div>
                            <div className={`text-[10px] truncate ${isActive ? 'text-teal-100' : 'text-slate-500'}`}>
                              {srv.bnTitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('guides', '')}
            className={`hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
              activeView === 'guides' ? 'text-teal-700 font-semibold' : ''
            }`}
          >
            Post-Op Guides
          </button>

          <button
            onClick={() => handleNavClick('portfolio', '#cases')}
            className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Case Studies
          </button>

          <button
            onClick={() => handleNavClick('portfolio', '#chambers')}
            className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Chambers
          </button>

          <button
            onClick={() => setActiveView('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-teal-50 text-teal-800 border border-teal-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-teal-600" />
            <span>Dashboard</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => setShowBookingModal(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 rounded-xl shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Calendar className="w-4 h-4 text-white shrink-0" />
            <span className="hidden sm:inline">Book Consultation</span>
            <span className="sm:hidden">Book</span>
          </button>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg max-h-[82vh] overflow-y-auto">
          <button
            onClick={() => handleNavClick('portfolio', '#hero')}
            className="w-full text-left px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 rounded-xl transition-colors"
          >
            Overview
          </button>

          {/* Mobile Expandable Treatment & Service Submenu */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesExpanded((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-teal-50"
            >
              <span>Treatment &amp; Service ({DOCTOR_TREATMENTS_CATALOG.length})</span>
              <ChevronDown
                className={`w-4 h-4 text-teal-700 transition-transform ${
                  mobileServicesExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileServicesExpanded && (
              <div className="px-2 pb-2 space-y-1 border-t border-slate-200/70 pt-2 bg-white">
                {DOCTOR_TREATMENTS_CATALOG.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleSelectServiceFromMenu(srv.id)}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-teal-50 text-left transition-colors"
                  >
                    <img
                      src={srv.miniImage}
                      alt={srv.shortMenuLabel}
                      className="w-8 h-8 rounded-md object-cover shrink-0 border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {srv.shortMenuLabel}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {srv.bnTitle}
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('guides', '')}
            className="w-full text-left px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 rounded-xl transition-colors"
          >
            Post-Op Guides
          </button>

          <button
            onClick={() => handleNavClick('portfolio', '#cases')}
            className="w-full text-left px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 rounded-xl transition-colors"
          >
            Case Studies
          </button>

          <button
            onClick={() => handleNavClick('portfolio', '#chambers')}
            className="w-full text-left px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 rounded-xl transition-colors"
          >
            Chambers
          </button>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setActiveView('dashboard');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-teal-900 bg-teal-50 border border-teal-200 rounded-xl"
            >
              <Activity className="w-4 h-4 text-teal-600" />
              <span>Open Clinical Dashboard ({roleBadge.label})</span>
            </button>

            <button
              onClick={() => {
                setShowRoleModal(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200"
            >
              <User className="w-3.5 h-3.5" />
              <span>Switch Portal Role (Current: {role.toUpperCase()})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
