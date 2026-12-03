import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DOCTOR_TREATMENTS_CATALOG } from '../data/treatmentsCatalog';
import { DOCTOR_INFO } from '../data/initialData';
import { ServiceMiniLogo } from './ServiceMiniLogo';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  HelpCircle,
  ChevronRight,
  Stethoscope,
  MapPin
} from 'lucide-react';

const WhatsAppLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.458 1.714 6.398L3.2 28.8l6.566-1.69A12.748 12.748 0 0 0 16.004 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.438a10.61 10.61 0 0 1-5.414-1.482l-.388-.23-3.896 1.004 1.04-3.796-.252-.402a10.598 10.598 0 0 1-1.624-5.732c0-5.862 4.776-10.638 10.638-10.638 5.862 0 10.638 4.776 10.638 10.638 0 5.862-4.776 10.638-10.638 10.638h-.104Zm5.834-7.968c-.32-.16-1.89-.932-2.184-1.038-.292-.106-.506-.16-.72.16-.212.32-.824 1.038-1.01 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.73-.986-2.37-.26-.624-.524-.54-.72-.55-.186-.01-.4-.01-.612-.01-.214 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.444 5.466 4.828.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.616-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.374Z" />
  </svg>
);

export const ServiceDetailView: React.FC = () => {
  const { selectedServiceId, openServiceDetail, setActiveView } = useApp();

  const service =
    DOCTOR_TREATMENTS_CATALOG.find((item) => item.id === selectedServiceId) ||
    DOCTOR_TREATMENTS_CATALOG[0];

  const whatsappUrl = `https://wa.me/8801712530515?text=${encodeURIComponent(
    `Assalamu Alaikum, I would like to book a consultation with Assistant Professor Dr. Faisal Amin Ahmed for: ${service.enTitle} (${service.bnTitle}).`
  )}`;

  // Dynamic SEO Document Title & Meta Description per Dedicated Service Page
  useEffect(() => {
    const prevTitle = document.title;
    document.title = service.seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute('content', service.seoDescription);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    const prevKeywords = metaKeywords?.getAttribute('content') || '';
    if (metaKeywords) {
      metaKeywords.setAttribute('content', service.seoKeywords.join(', '));
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (metaKeywords && prevKeywords) metaKeywords.setAttribute('content', prevKeywords);
    };
  }, [service]);

  const relatedServices = DOCTOR_TREATMENTS_CATALOG.filter(
    (item) => item.id !== service.id && item.department === service.department
  );

  return (
    <article className="relative overflow-hidden min-h-screen pb-16">
      {/* Full-page Service-Specific Medical Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-100/82 via-cyan-100/78 to-sky-100/82" />
      </div>

      {/* Dedicated Service Hero Banner */}
      <div className="relative z-10 overflow-hidden text-white border-b-4 border-amber-400/70">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#062438]/88 via-[#093c53]/82 to-[#0d5e63]/86" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-6 relative z-10">
          {/* Breadcrumb & Back */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                setActiveView('portfolio');
                setTimeout(() => {
                  document.querySelector('#specialties')?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              className="inline-flex items-center gap-1.5 text-teal-200 hover:text-white font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to All Treatments &amp; Services</span>
            </button>

            <div className="flex items-center gap-1.5 text-teal-200/80">
              <span>Treatment &amp; Service</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-amber-200 font-semibold">{service.shortMenuLabel}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info & WhatsApp Book Consultation Button */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <ServiceMiniLogo type={service.department} size="md" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {service.departmentLabel}
                  </div>
                  <div className="text-xs text-teal-100">
                    Assistant Professor Dr. Faisal Amin Ahmed · BMDC REG: {DOCTOR_INFO.bmdcRegNumber}
                  </div>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight text-balance">
                {service.bnTitle}
              </h1>

              <h2 className="text-base sm:text-xl font-bold text-cyan-200 leading-snug">
                {service.enTitle}
              </h2>

              <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-2xl">
                {service.summary}
              </p>

              {/* Key Highlights */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-emerald-100 font-medium">
                {service.highlights.map((hl) => (
                  <span key={hl} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>{hl}</span>
                  </span>
                ))}
              </div>

              {/* ONLY WhatsApp Book Consultation Button (No phone text inside button) */}
              <div className="pt-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#128C7E] hover:bg-[#25D366] border border-emerald-300/60 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-all cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 ring-1 ring-white/85">
                    <WhatsAppLogoIcon className="w-4 h-4" />
                  </span>
                  <span>Book Consultation</span>
                </a>
              </div>
            </div>

            {/* Right Service Related Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-slate-900 aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-bold truncate">{service.shortMenuLabel}</span>
                  <span className="font-mono text-amber-200 font-semibold shrink-0">
                    Dhaka Orthopedic Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Body + Sidebar Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Clinical Content (8 Columns) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Clinical Overview (English + Bengali) */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-2.5 text-teal-800 border-b border-slate-100 pb-3">
                <Stethoscope className="w-5 h-5 text-teal-600 shrink-0" />
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Clinical Overview &amp; Treatment Details
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>{service.detailedOverview}</p>
                <div className="p-4 sm:p-5 rounded-xl bg-teal-50/70 border border-teal-100 text-slate-800 font-medium leading-relaxed">
                  {service.bnOverview}
                </div>
              </div>
            </section>

            {/* Common Symptoms */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Common Symptoms Requiring Specialist Evaluation (লক্ষণসমূহ)
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.symptoms.map((sym) => (
                  <li
                    key={sym}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="leading-snug">{sym}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Surgical & Non-Surgical Approach + Recovery */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Diagnostic &amp; Surgical Protocol
              </h3>
              <div className="space-y-2.5">
                {service.treatmentApproach.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-sky-50/60 border border-sky-100 text-xs sm:text-sm text-slate-800"
                  >
                    <span className="w-6 h-6 rounded-lg bg-teal-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                    Expected Recovery &amp; Rehabilitation Timeline
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {service.recoveryTimeline}
                  </p>
                </div>
              </div>
            </section>

            {/* Patient FAQs */}
            {service.faqs.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <HelpCircle className="w-5 h-5 text-teal-600 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Frequently Asked Questions
                  </h3>
                </div>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                      <div className="text-sm font-bold text-slate-900">
                        {faq.question}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom WhatsApp Consultation Card */}
            <section className="rounded-2xl bg-gradient-to-r from-[#073b4c] via-[#0b4f6c] to-[#0f766e] text-white p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Direct Orthopedic Consultation
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold">
                  Need Specialist Advice for {service.shortMenuLabel}?
                </h3>
                <p className="text-xs sm:text-sm text-teal-100">
                  Connect directly via WhatsApp to schedule your consultation with Assistant Professor Dr. Faisal Amin Ahmed.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-bold text-white bg-[#128C7E] hover:bg-[#25D366] border border-emerald-300/60 rounded-xl shadow-lg transition-all shrink-0 whitespace-nowrap min-h-[48px]"
              >
                <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 ring-1 ring-white/85">
                  <WhatsAppLogoIcon className="w-4 h-4" />
                </span>
                <span>Book Consultation</span>
              </a>
            </section>

            {/* Clean Unboxed SEO Topics Reference */}
            <div className="px-2 pt-2 text-xs text-slate-500 leading-relaxed">
              <span className="font-semibold text-slate-700">Related Clinical Topics: </span>
              {service.seoKeywords.join(' · ')}
            </div>
          </div>

          {/* Right Sidebar: Surgeon Summary & All 14 Services Menu (4 Columns) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Doctor Quick Profile */}
            <div className="bg-white rounded-2xl border border-teal-200 overflow-hidden shadow-xs">
              <div className="p-5 flex items-center gap-3.5 bg-gradient-to-r from-teal-50/80 to-sky-50/80 border-b border-teal-100">
                <img
                  src={DOCTOR_INFO.heroOtPhoto}
                  alt={DOCTOR_INFO.shortTitle}
                  className="w-16 h-16 rounded-xl object-cover object-top border border-teal-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-amber-700 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>BMDC REG: {DOCTOR_INFO.bmdcRegNumber}</span>
                  </div>
                  <div className="text-sm font-extrabold text-slate-900 truncate mt-0.5">
                    {DOCTOR_INFO.shortTitle}
                  </div>
                  <div className="text-[11px] text-teal-800 font-semibold leading-snug">
                    Head of Dept., Border Guard Hospital · Former Consultant, NITOR
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>MS (Ortho - BSMMU), Dip. Spine Surgery (Switzerland), FCS &amp; FICS (USA), MRCPS (UK)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>Long Life Hospital (Kolabagan) · Popular Diagnostic (North Badda &amp; Dhanmondi)</span>
                  </div>
                </div>

                {/* ONLY WhatsApp Book Consultation Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-4 text-sm font-bold text-white bg-[#128C7E] hover:bg-[#25D366] rounded-xl shadow-sm transition-all min-h-[46px]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 ring-1 ring-white/80">
                    <WhatsAppLogoIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Book Consultation</span>
                </a>
              </div>
            </div>

            {/* Related Department Treatments */}
            {relatedServices.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                  Related {service.departmentLabel} Services
                </h4>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => openServiceDetail(rel.id)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 hover:border-teal-300 hover:bg-teal-50/50 text-left transition-all cursor-pointer"
                    >
                      <img
                        src={rel.miniImage}
                        alt={rel.shortMenuLabel}
                        className="w-11 h-11 rounded-lg object-cover shrink-0 border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {rel.shortMenuLabel}
                        </div>
                        <div className="text-[11px] text-slate-600 truncate">
                          {rel.bnTitle}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Complete Treatment & Service Submenu Index */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                All Treatment &amp; Service Pages
              </h4>
              <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
                {DOCTOR_TREATMENTS_CATALOG.map((item) => {
                  const isActive = item.id === service.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openServiceDetail(item.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-teal-600 text-white font-bold'
                          : 'text-slate-700 hover:bg-slate-100 font-medium'
                      }`}
                    >
                      <span className="truncate">{item.shortMenuLabel}</span>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
