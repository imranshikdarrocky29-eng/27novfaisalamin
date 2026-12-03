import React from 'react';
import { useApp } from '../context/AppContext';
import { DOCTOR_INFO } from '../data/initialData';
import { CLINICAL_IMAGES } from '../data/treatmentImages';
import { 
  Calendar, 
  Award, 
  MapPin, 
  ShieldCheck,
  PhoneCall,
  GraduationCap,
  Building2
} from 'lucide-react';
import { ServiceMiniLogo } from './ServiceMiniLogo';

export const HeroSection: React.FC = () => {
  const { setShowBookingModal, openServiceDetail } = useApp();

  const whatsappConsultUrl = `https://wa.me/8801712530515?text=${encodeURIComponent(
    'Assalamu Alaikum, I would like to book a consultation with Assistant Professor Dr. Faisal Amin Ahmed.'
  )}`;

  const departmentVisuals = [
    {
      title: 'Spine Surgery',
      bn: 'মেরুদণ্ড ও ডিস্ক প্রলাপস',
      image: CLINICAL_IMAGES.spine,
      type: 'spine' as const,
      serviceId: 'trt-spine-pid-plid',
      accent: 'from-sky-500/85 to-cyan-700/85'
    },
    {
      title: 'Knee Arthroscopy',
      bn: 'লিগামেন্ট ও স্পোর্টস',
      image: CLINICAL_IMAGES.arthroscopy,
      type: 'arthroscopy' as const,
      serviceId: 'trt-acl-pcl',
      accent: 'from-indigo-500/85 to-violet-700/85'
    },
    {
      title: 'Trauma & Fractures',
      bn: 'হাড় ও জয়েন্ট ভাঙ্গা',
      image: CLINICAL_IMAGES.trauma,
      type: 'trauma' as const,
      serviceId: 'trt-fracture',
      accent: 'from-rose-500/85 to-red-700/85'
    },
    {
      title: 'Joint Replacement',
      bn: 'হিপ ও নী রিপ্লেসমেন্ট',
      image: CLINICAL_IMAGES.joint,
      type: 'joint' as const,
      serviceId: 'trt-hip-knee-replacement',
      accent: 'from-teal-500/85 to-emerald-700/85'
    }
  ];

  return (
    <section id="hero" className="relative text-white pt-8 pb-14 sm:pt-12 sm:pb-16 overflow-hidden border-b-4 border-amber-400/75">
      {/* Real Orthopedic Surgical Theater & Spine MRI Photographic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={CLINICAL_IMAGES.heroBg}
          alt="Modern Orthopedic Spine & Trauma Surgical Suite with MRI Displays"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Balanced vibrant teal-cobalt gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#051f33]/92 via-[#09384f]/84 to-[#0c5a5c]/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041826]/95 via-transparent to-[#031420]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Doctor Name + Designation FIRST, then Prestige Card BELOW Designation, then Visuals & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Stylish Highlighted Doctor Title & Designation at the Top */}
              <div>
                <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-amber-300 mb-1.5">
                  Assistant Professor · Senior Orthopedic Consultant
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-balance leading-[1.12]">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-amber-200 drop-shadow-sm">
                    Dr. Faisal Amin Ahmed
                  </span>
                </h1>
                <div className="mt-2 h-1 w-28 rounded-full bg-gradient-to-r from-amber-300 via-teal-300 to-cyan-400" />
              </div>

              {/* Highlighted Specialty & Qualifications Box */}
              <div className="space-y-2 bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-4 sm:p-5">
                <h2 className="text-lg sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-200 to-amber-200">
                  Orthopedic Spine, Trauma, Arthroscopy &amp; Joint Replacement Surgeon
                </h2>
                <p className="text-xs sm:text-sm text-cyan-50/95 font-medium leading-relaxed">
                  {DOCTOR_INFO.degrees} · AO Spine &amp; AO Trauma Fellow · Arthroscopy &amp; Sports Medicine (Ganga Hospital, India) · Pain Management &amp; Spine Intervention · Arthroplasty Fellow (IBMP, India).
                </p>
              </div>

              {/* Prestige Designation & BMDC Card Placed Directly BELOW Doctor Name & Designation */}
              <div className="rounded-2xl bg-gradient-to-r from-white/12 via-teal-500/15 to-amber-500/12 backdrop-blur-md border border-white/25 p-4 shadow-xl space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 to-amber-200 px-3 py-1 rounded-lg shadow-xs text-xs tracking-wide">
                    <ShieldCheck className="w-4 h-4 text-slate-950 shrink-0" />
                    <span>BMDC REG: {DOCTOR_INFO.bmdcRegNumber}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200 bg-cyan-500/20 px-3 py-1 rounded-lg border border-cyan-300/35">
                    <Award className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>Assistant Professor &amp; Head of Dept.</span>
                  </span>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-2 text-white font-semibold">
                    <Building2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                    <span>
                      Department of Orthopedic Surgery · <strong className="text-amber-200">Border Guard Hospital</strong> (Shaheed Zakir Hossain Hospital), Pilkhana, Dhaka
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-200 font-semibold">
                    <GraduationCap className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>Former Consultant, <strong>NITOR</strong> (পঙ্গু হাসপাতাল)</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-semibold text-amber-100 bg-black/25 px-3 py-1.5 rounded-xl border border-white/15">
                  <span>MS (Ortho - BSMMU)</span>
                  <span className="text-teal-300">·</span>
                  <span>Dip. Spine (Switzerland)</span>
                  <span className="text-teal-300">·</span>
                  <span>FCS &amp; FICS (USA)</span>
                  <span className="text-teal-300">·</span>
                  <span>MRCPS (UK)</span>
                </div>
              </div>
            </div>

            {/* 4 Colorful Department Visual Thumbnails Linking to Dedicated Service Pages */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {departmentVisuals.map((dept) => (
                <button
                  key={dept.title}
                  type="button"
                  onClick={() => openServiceDetail(dept.serviceId)}
                  className="group relative h-28 sm:h-32 rounded-xl overflow-hidden border border-white/25 hover:border-amber-300 shadow-lg text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${dept.accent} opacity-75 group-hover:opacity-85 transition-opacity`} />
                  <div className="absolute inset-0 p-2.5 flex flex-col justify-between">
                    <div className="self-start">
                      <ServiceMiniLogo type={dept.type} size="sm" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-tight drop-shadow-xs">
                        {dept.title}
                      </div>
                      <div className="text-[10px] text-white/95 font-medium truncate">
                        {dept.bn}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Action Buttons: Chamber Consultation + WhatsApp Book Consultation (No Phone Text Inside Button) */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                onClick={() => setShowBookingModal(true)}
                className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-200 to-teal-200 hover:from-amber-200 hover:to-white rounded-xl shadow-lg hover:shadow-amber-400/25 transition-all cursor-pointer whitespace-nowrap min-h-[46px]"
              >
                <Calendar className="w-4 h-4 text-slate-950 shrink-0" />
                <span>Book Chamber Consultation</span>
              </button>

              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-[#128C7E]/95 hover:bg-[#25D366] border border-emerald-300/60 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-all cursor-pointer whitespace-nowrap min-h-[46px]"
              >
                <span className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 ring-1 ring-white/85">
                  <svg viewBox="0 0 32 32" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                    <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.458 1.714 6.398L3.2 28.8l6.566-1.69A12.748 12.748 0 0 0 16.004 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.438a10.61 10.61 0 0 1-5.414-1.482l-.388-.23-3.896 1.004 1.04-3.796-.252-.402a10.598 10.598 0 0 1-1.624-5.732c0-5.862 4.776-10.638 10.638-10.638 5.862 0 10.638 4.776 10.638 10.638 0 5.862-4.776 10.638-10.638 10.638h-.104Zm5.834-7.968c-.32-.16-1.89-.932-2.184-1.038-.292-.106-.506-.16-.72.16-.212.32-.824 1.038-1.01 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.73-.986-2.37-.26-.624-.524-.54-.72-.55-.186-.01-.4-.01-.612-.01-.214 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.444 5.466 4.828.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.616-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.374Z" />
                  </svg>
                </span>
                <span>Book Consultation</span>
              </a>
            </div>

            {/* Chamber Locations Quick Info (No Chamber Timings) */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-100/90 pt-3 border-t border-white/15">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Long Life Hospital, Kolabagan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>Popular Diagnostic, North Badda &amp; Dhanmondi</span>
              </div>
              <a
                href={`tel:${DOCTOR_INFO.emergencyTraumaHotline.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 text-amber-200 hover:text-white font-semibold"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Serial: {DOCTOR_INFO.emergencyTraumaHotline}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual with Real Doctor Photos (Top Photo Fixed First) */}
          <div className="lg:col-span-5 flex flex-col">
            <HeroPhotoShowcase />
          </div>
        </div>

        {/* 4-Column Colorful KPI Strip below Hero Split */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 pt-6 border-t border-white/15">
          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              16+
            </div>
            <div className="text-xs text-teal-100 font-medium mt-1">
              Years Surgical Experience
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-200 font-mono tabular-nums">
              1,950+
            </div>
            <div className="text-xs text-teal-100 font-medium mt-1">
              Complex Spine Surgeries
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-200 font-mono tabular-nums">
              2,550+
            </div>
            <div className="text-xs text-teal-100 font-medium mt-1">
              Trauma, Arthroscopy &amp; Joint Cases
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-200 font-mono tabular-nums">
              99.4%
            </div>
            <div className="text-xs text-teal-100 font-medium mt-1">
              Patient Satisfaction Rate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroPhotoShowcase: React.FC = () => {
  const [photoIndex, setPhotoIndex] = React.useState<number>(0);

  const photos = [
    {
      src: DOCTOR_INFO.heroOtPhoto,
      title: 'Spine & Trauma Operating Theater',
      subtitle: 'Assistant Professor Dr. Faisal Amin Ahmed · Head of Dept. Orthopedics',
      badge: 'Senior Spine Surgeon'
    },
    {
      src: DOCTOR_INFO.chamberLhlPhoto,
      title: 'Executive Chamber · Long Life Hospital',
      subtitle: 'Consultation Suite 302 · 161/A Lake Circus, Kolabagan',
      badge: 'Bone & Spine Care'
    },
    {
      src: DOCTOR_INFO.consultationDeskPhoto,
      title: 'Orthopedic Diagnostic Suite',
      subtitle: 'Clinical Examination · MRI & Radiologic Review',
      badge: 'BMDC Reg: A-48557'
    }
  ];

  const current = photos[photoIndex];

  return (
    <div className="relative w-full h-full flex flex-col">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/25 bg-[#062233]/90 backdrop-blur-md flex-1 flex flex-col">
        {/* Top Interactive View Selector Bar */}
        <div className="bg-black/35 backdrop-blur-md px-3 py-2 border-b border-white/15 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1 overflow-x-auto">
            {photos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPhotoIndex(idx)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  photoIndex === idx
                    ? 'bg-gradient-to-r from-teal-400 to-sky-400 text-slate-950 shadow-xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {idx === 0 ? 'Surgical OT' : (idx === 1 ? 'Chamber (LHL)' : 'Diagnostics')}
              </button>
            ))}
          </div>

          <span className="text-[10px] text-teal-200 font-mono hidden sm:inline shrink-0 ml-2">
            {photoIndex + 1} / 3
          </span>
        </div>

        {/* Display Image */}
        <div className="relative h-[340px] sm:h-[420px] lg:flex-1 bg-slate-900 overflow-hidden">
          <img
            key={current.src}
            src={current.src}
            alt={`${DOCTOR_INFO.shortTitle} - ${current.title}`}
            className="w-full h-full object-cover object-top transition-all duration-300"
            referrerPolicy="no-referrer"
          />

          {/* Contrast scrim at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#051b2b] via-transparent to-transparent pointer-events-none" />

          {/* Corner badge */}
          <div className="absolute top-3 right-3 bg-teal-950/85 backdrop-blur-md text-[11px] text-amber-200 px-2.5 py-1 rounded-lg border border-amber-300/40 font-semibold">
            {current.badge}
          </div>
        </div>

        {/* Bottom doctor credential overlay */}
        <div className="p-4 bg-[#07273b]/95 border-t border-white/15">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <span className="truncate">{DOCTOR_INFO.shortTitle}</span>
                <Award className="w-4 h-4 text-amber-300 shrink-0" />
              </div>
              <div className="text-xs text-teal-300 font-semibold truncate">
                {current.title}
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                {current.subtitle}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs font-mono font-bold text-amber-300 tabular-nums">
                {DOCTOR_INFO.surgeriesCompleted}+
              </div>
              <div className="text-[10px] text-teal-200 uppercase tracking-wider">
                Surgeries
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
