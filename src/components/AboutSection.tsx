import React from 'react';
import { DOCTOR_INFO } from '../data/initialData';
import { CLINICAL_IMAGES } from '../data/treatmentImages';
import { 
  Award, 
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { ServiceMiniLogo } from './ServiceMiniLogo';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-16 sm:py-20 overflow-hidden border-b-4 border-amber-400/70">
      {/* Full-bleed Orthopedic Trauma Surgical Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CLINICAL_IMAGES.trauma}
          alt="Orthopedic Trauma & Fracture Surgery Background"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100/82 via-orange-100/76 to-emerald-100/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Doctor Clinical Consultation Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-2xl bg-gradient-to-b from-[#073347] to-[#0b4f5c] p-4 border-2 border-amber-300/70 shadow-2xl text-center text-white">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-xl bg-slate-900 border border-white/20">
                <img
                  src={DOCTOR_INFO.consultationDeskPhoto}
                  alt="Assistant Professor Dr. Faisal Amin Ahmed in Orthopedic Diagnostic Suite"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-2.5 left-2.5 bg-teal-950/90 text-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-xs border border-amber-300/40 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>BMDC REG: {DOCTOR_INFO.bmdcRegNumber}</span>
                </div>
              </div>

              <div className="mt-4 space-y-1 text-left px-1">
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center justify-between gap-2">
                  <span>{DOCTOR_INFO.name}</span>
                  <Award className="w-4 h-4 text-amber-300 shrink-0" />
                </h3>
                <div className="text-xs font-bold text-amber-200">
                  Head of Department, Orthopedic Surgery · Border Guard Hospital
                </div>
                <div className="text-[11px] text-teal-100 font-mono">
                  Former Consultant NITOR · BMDC Reg: {DOCTOR_INFO.bmdcRegNumber}
                </div>
                <div className="text-xs text-cyan-100/90 mt-1">
                  {DOCTOR_INFO.specialty}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/15 grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/15">
                  <div className="font-extrabold text-amber-300 text-sm font-mono tabular-nums">16+ Years</div>
                  <div className="text-[11px] text-teal-100">Clinical Experience</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/15">
                  <div className="font-extrabold text-cyan-200 text-sm font-mono tabular-nums">4,500+</div>
                  <div className="text-[11px] text-teal-100">Successful Surgeries</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Academic Bio & Fellowships */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 to-amber-200 px-3 py-1 rounded-lg tracking-wide uppercase mb-3 shadow-xs">
                <span>02</span>
                <span>·</span>
                <span>Academic Leadership &amp; International Fellowships</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                Department Head &amp; Internationally Fellowed Surgeon
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {DOCTOR_INFO.bio}
            </p>

            {/* Academic Credentials List */}
            <div className="space-y-3 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-teal-700" />
                <span>Academic Appointments &amp; Fellowships</span>
              </h4>

              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {DOCTOR_INFO.credentials.map((cred, idx) => {
                  let logoType: 'spine' | 'trauma' | 'arthroscopy' | 'joint' | 'pain' | 'rehab' = 'rehab';
                  const lower = (cred.title + ' ' + cred.institution).toLowerCase();
                  if (lower.includes('spine')) logoType = 'spine';
                  else if (lower.includes('trauma')) logoType = 'trauma';
                  else if (lower.includes('arthroscopy') || lower.includes('sports')) logoType = 'arthroscopy';
                  else if (lower.includes('arthroplasty') || lower.includes('joint')) logoType = 'joint';
                  else if (lower.includes('pain')) logoType = 'pain';

                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-3 hover:border-teal-300 transition-all shadow-2xs"
                    >
                      <div className="flex items-start gap-3">
                        <ServiceMiniLogo type={logoType} size="sm" />
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                            {cred.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                            {cred.institution}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
                        {cred.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Professional Memberships */}
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>International Professional Societies</span>
              </h4>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-700">
                {DOCTOR_INFO.memberships.map((mem, mIdx) => (
                  <span
                    key={mIdx}
                    className="font-medium text-slate-800"
                  >
                    {mIdx > 0 && <span aria-hidden="true" className="text-teal-500 mr-2">·</span>}
                    {mem}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
