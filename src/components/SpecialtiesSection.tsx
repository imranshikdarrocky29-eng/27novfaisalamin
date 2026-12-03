import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Check, 
  ArrowRight, 
  Calendar,
  BookOpen
} from 'lucide-react';
import { ServiceMiniLogo, ServicesMiniLogosBar, ServiceType } from './ServiceMiniLogo';
import { DOCTOR_TREATMENTS_CATALOG } from '../data/treatmentsCatalog';
import { CLINICAL_IMAGES } from '../data/treatmentImages';

export const SpecialtiesSection: React.FC = () => {
  const { setActiveView, openBookingForTreatment, openServiceDetail } = useApp();
  const [activeDeptFilter, setActiveDeptFilter] = useState<'all' | ServiceType>('all');

  const departments: Record<ServiceType, {
    title: string;
    bnSubtitle: string;
    lead: string;
    credentialBadge: string;
    image: string;
    gradient: string;
    consultationType: 'spine_consultation' | 'trauma_fracture' | 'second_opinion' | 'joint_replacement' | 'telemedicine' | 'post_op_review';
  }> = {
    spine: {
      title: 'Orthopedic Spine Surgery & Decompression',
      bnSubtitle: 'মেরুদণ্ডের ডিস্ক প্রলাপস (Cervical PID, PLID), Spondylolisthesis ও মেরুদণ্ড ব্যথা',
      lead: 'Microsurgical nerve decompression, MIS-TLIF stabilization, and vertebral compression/burst fracture fixation.',
      credentialBadge: 'Diploma in Spine Surgery (Switzerland) · AO Spine (India)',
      image: CLINICAL_IMAGES.spine,
      gradient: 'from-sky-600 to-cyan-700',
      consultationType: 'spine_consultation'
    },
    arthroscopy: {
      title: 'Arthroscopy & Sports Medicine',
      bnSubtitle: 'না কেটে আর্থোস্কপির মাধ্যমে হাঁটুর লিগামেন্ট (ACL / PCL, LCL / MCL) ও স্পোর্টস ইনজুরি',
      lead: 'Keyhole endoscopic ligament reconstruction, meniscal repair, and athletic shoulder stabilization.',
      credentialBadge: 'Ganga Hospital Arthroscopy · PICASI-APKS Knee Course (India)',
      image: CLINICAL_IMAGES.arthroscopy,
      gradient: 'from-indigo-600 to-violet-700',
      consultationType: 'second_opinion'
    },
    trauma: {
      title: 'Orthopedic Trauma & Fracture Surgery',
      bnSubtitle: 'হাড় ও জয়েন্ট ভাঙ্গা, পেলভিক ফ্র্যাকচার এবং যাবতীয় ট্রমা সার্জারী',
      lead: 'AO Trauma biological locking compression plating (MIPO), interlocking nailing, and complex non-union reconstruction.',
      credentialBadge: 'AO Trauma Basic & Advanced (Switzerland & India)',
      image: CLINICAL_IMAGES.trauma,
      gradient: 'from-rose-600 to-red-700',
      consultationType: 'trauma_fracture'
    },
    joint: {
      title: 'Hip & Knee Joint Replacement (Arthroplasty)',
      bnSubtitle: 'হিপ এন্ড নী জয়েন্ট রিপ্লেসমেন্ট সার্জারী এবং বাত ব্যথা বা আর্থ্রাইটিস',
      lead: 'Muscle-sparing total knee replacement (TKA), ceramic total hip replacement (THA), and revision arthroplasty.',
      credentialBadge: 'Fellowship in Arthroscopy and Arthroplasty (IBMP, India)',
      image: CLINICAL_IMAGES.joint,
      gradient: 'from-teal-600 to-emerald-700',
      consultationType: 'joint_replacement'
    },
    pain: {
      title: 'Interventional Pain, Shoulder & Joint Care',
      bnSubtitle: 'ফ্রোজেন শোল্ডার, ঘাড়-কোমর ব্যথা, হাড়ের জয়েন্টে ব্যথা ও গোড়ালি ব্যথা',
      lead: 'Ultrasound and fluoroscopy-guided targeted nerve blocks, joint preservation injections, and clinical rehabilitation.',
      credentialBadge: 'Fellowship in Pain Management & Spine Intervention (India)',
      image: CLINICAL_IMAGES.painPhysio,
      gradient: 'from-amber-500 to-orange-600',
      consultationType: 'telemedicine'
    },
    rehab: {
      title: 'Post-Op Care Guides & Recovery Protocols',
      bnSubtitle: 'অপারেশন পরবর্তী পুনর্বাসন ও ফিজিওথেরাপি নির্দেশিকা',
      lead: 'Structured post-operative mobilization milestones, weight-bearing schedules, and warning symptom checklists.',
      credentialBadge: 'Border Guard Hospital & NITOR Surgical Protocols',
      image: CLINICAL_IMAGES.painPhysio,
      gradient: 'from-emerald-600 to-teal-700',
      consultationType: 'post_op_review'
    }
  };

  const filteredTreatments = activeDeptFilter === 'all'
    ? DOCTOR_TREATMENTS_CATALOG
    : DOCTOR_TREATMENTS_CATALOG.filter(t => t.department === activeDeptFilter);

  const featuredTreatments = filteredTreatments.filter(t => t.featured);
  const standardTreatments = filteredTreatments.filter(t => !t.featured);

  const activeDepartmentInfo = activeDeptFilter !== 'all' ? departments[activeDeptFilter] : null;

  return (
    <section
      id="specialties"
      className="relative py-16 sm:py-20 overflow-hidden border-b-4 border-teal-400/70"
    >
      {/* Full-bleed Orthopedic Treatment Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CLINICAL_IMAGES.arthroscopy}
          alt="Arthroscopic Orthopedic Surgery Background"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-100/80 via-cyan-100/74 to-sky-200/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-gradient-to-r from-teal-700 to-sky-700 px-3 py-1 rounded-lg tracking-wide uppercase mb-3 shadow-xs">
              <span>01</span>
              <span>·</span>
              <span>Comprehensive Orthopedic, Spine &amp; Trauma Treatments</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
              সকল চিকিৎসা সেবা ও সার্জিক্যাল ডিপার্টমেন্ট সমূহ
            </h2>
            <p className="mt-2.5 text-slate-600 leading-relaxed text-sm sm:text-base">
              Assistant Professor Dr. Faisal Amin Ahmed delivers specialized non-surgical &amp; surgical care 
              covering keyhole arthroscopy, spine decompression, complex bone fractures, arthritis, and joint replacement.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveView('guides')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-colors self-start lg:self-auto shrink-0 cursor-pointer min-h-[44px]"
          >
            <BookOpen className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Read Post-Op Care Guides</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

        {/* Services Mini Logos Bar */}
        <ServicesMiniLogosBar
          onSelectService={(t) => {
            if (t === 'rehab') {
              setActiveView('guides');
            } else {
              setActiveDeptFilter(t as ServiceType);
            }
          }}
        />

        {/* Interactive Department Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200/80">
          <button
            type="button"
            onClick={() => setActiveDeptFilter('all')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap min-h-[42px] ${
              activeDeptFilter === 'all'
                ? 'bg-gradient-to-r from-teal-600 to-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
            }`}
          >
            All Treatments ({DOCTOR_TREATMENTS_CATALOG.length})
          </button>

          {(['spine', 'arthroscopy', 'trauma', 'joint', 'pain'] as ServiceType[]).map((deptKey) => (
            <button
              key={deptKey}
              type="button"
              onClick={() => setActiveDeptFilter(deptKey)}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap min-h-[42px] ${
                activeDeptFilter === deptKey
                  ? 'bg-white text-slate-900 shadow-xs border border-teal-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <ServiceMiniLogo type={deptKey} size="sm" />
              <span>
                {deptKey === 'spine' && 'Spine Surgery'}
                {deptKey === 'arthroscopy' && 'Arthroscopy & Sports'}
                {deptKey === 'trauma' && 'Trauma & Fractures'}
                {deptKey === 'joint' && 'Joint Replacement'}
                {deptKey === 'pain' && 'Pain & Joint Care'}
              </span>
            </button>
          ))}
        </div>

        {/* Active Department Spotlight Banner with Image (when a specific department tab is selected) */}
        {activeDepartmentInfo && (
          <div className="rounded-2xl overflow-hidden bg-white border border-teal-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative h-56 lg:h-auto min-h-[220px] bg-slate-100">
              <img
                src={activeDepartmentInfo.image}
                alt={activeDepartmentInfo.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${activeDepartmentInfo.gradient} opacity-25 pointer-events-none`} />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <ServiceMiniLogo type={activeDeptFilter as ServiceType} size="md" />
                  <div>
                    <div className="text-xs font-semibold text-teal-700">
                      {activeDepartmentInfo.credentialBadge}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {activeDepartmentInfo.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm font-semibold text-sky-800 pt-1">
                  {activeDepartmentInfo.bnSubtitle}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeDepartmentInfo.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openBookingForTreatment(activeDepartmentInfo.consultationType, activeDepartmentInfo.title)}
                  className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 rounded-xl shadow-xs transition-all cursor-pointer min-h-[44px]"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Book Consultation in this Department</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Signature Procedures (ACL/PCL Keyhole & Spine PID/PLID/Fracture) */}
        {featuredTreatments.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredTreatments.map((item) => (
              <div
                key={item.id}
                onClick={() => openServiceDetail(item.id)}
                className={`group rounded-2xl overflow-hidden bg-white border ${item.borderAccent} shadow-sm hover:shadow-md flex flex-col transition-all cursor-pointer`}
              >
                {/* Colorful top treatment photo */}
                <div className="relative h-56 sm:h-64 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ServiceMiniLogo type={item.department} size="sm" />
                      <span className="text-xs font-bold text-white truncate drop-shadow-xs">
                        {item.departmentLabel}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-amber-200 shrink-0">
                      Specialized Operation
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug">
                      {item.bnTitle}
                    </h3>
                    <div className={`text-xs font-bold ${item.badgeTextColor}`}>
                      {item.enTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-2 space-y-1.5">
                      {item.highlights.map((hl) => (
                        <div key={hl} className="flex items-center gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openServiceDetail(item.id);
                      }}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-gradient-to-r ${item.accentGradient} rounded-xl shadow-xs hover:opacity-95 transition-opacity cursor-pointer min-h-[44px]`}
                    >
                      <span>View Treatment Details &amp; Book</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* All Individual Treatments & Conditions Grid (Each with Photo & Separate Service Page) */}
        {standardTreatments.length > 0 && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                যাবতীয় অর্থোপেডিক ও ট্রমা চিকিৎসা সেবাসমূহ (Individual Treatments)
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                Click any treatment to open full clinical guide
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {standardTreatments.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => openServiceDetail(item.id)}
                  className={`group rounded-2xl overflow-hidden bg-white border ${item.borderAccent} shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-md transition-all flex flex-col cursor-pointer`}
                >
                  {/* Treatment Image Header */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <ServiceMiniLogo type={item.department} size="sm" />
                        <span className="text-[11px] font-bold text-white truncate">
                          {item.departmentLabel}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-white/90 shrink-0">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Treatment Content */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <h4 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug">
                        {item.bnTitle}
                      </h4>
                      <div className={`text-xs font-bold ${item.badgeTextColor}`}>
                        {item.enTitle}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
                        {item.highlights.map((hl) => (
                          <span key={hl} className="inline-flex items-center gap-1">
                            <Check className="w-3 h-3 text-teal-600 shrink-0" />
                            <span>{hl}</span>
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openServiceDetail(item.id);
                        }}
                        className={`w-full flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-gradient-to-r ${item.accentGradient} rounded-xl hover:opacity-95 transition-opacity cursor-pointer min-h-[42px]`}
                      >
                        <span>View Details &amp; Book</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
