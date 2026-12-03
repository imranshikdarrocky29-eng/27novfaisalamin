import React from 'react';
import { useApp } from '../context/AppContext';
import { DOCTOR_INFO, CHAMBERS } from '../data/initialData';
import { CLINICAL_IMAGES } from '../data/treatmentImages';
import { 
  ShieldCheck, 
  Calendar, 
  Activity, 
  Stethoscope,
  Mail
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView, openServiceDetail, setShowBookingModal, setShowRoleModal } = useApp();

  return (
    <footer className="relative overflow-hidden text-slate-200 border-t-4 border-teal-400/50 text-xs">
      {/* Full-bleed Medical Rehabilitation Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CLINICAL_IMAGES.painPhysio}
          alt="Orthopedic Care & Physiotherapy Background"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#06283d]/90 via-[#09384f]/86 to-[#0b4f5c]/90" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-14 space-y-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Doctor Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-white font-bold text-base">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-sky-400 text-slate-950 flex items-center justify-center shadow-xs">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span>{DOCTOR_INFO.shortTitle}</span>
            </div>

            <p className="text-teal-50/85 text-xs leading-relaxed">
              Assistant Professor &amp; Head of Orthopedic Surgery, Border Guard Hospital (Pilkhana) 
              &amp; Former Consultant NITOR. Spine, Trauma, Arthroscopy &amp; Joint Replacement Specialist.
            </p>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="text-amber-300 font-bold">
                BMDC REG: {DOCTOR_INFO.bmdcRegNumber}
              </div>
              <div className="text-teal-100">
                Hotline: <span className="text-white font-semibold">{DOCTOR_INFO.emergencyTraumaHotline}</span>
              </div>
              <div className="flex items-center gap-1.5 text-cyan-200">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{DOCTOR_INFO.contactEmail}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Clinical Domains (Link directly to dedicated service pages) */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Specialized Treatments
            </h4>
            <ul className="space-y-2 text-teal-100/85">
              <li>
                <button
                  onClick={() => openServiceDetail('trt-acl-pcl')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Arthroscopic Knee Ligament (ACL / PCL, LCL / MCL)
                </button>
              </li>
              <li>
                <button
                  onClick={() => openServiceDetail('trt-spine-pid-plid')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Spine Disc Prolapse (PID / PLID) &amp; Spondylolisthesis
                </button>
              </li>
              <li>
                <button
                  onClick={() => openServiceDetail('trt-fracture')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Orthopedic Trauma &amp; Complex Fracture Surgery
                </button>
              </li>
              <li>
                <button
                  onClick={() => openServiceDetail('trt-hip-knee-replacement')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Hip &amp; Knee Joint Replacement (Arthroplasty)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveView('guides'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-white transition-colors text-amber-300 font-semibold text-left cursor-pointer"
                >
                  Post-Op Care Guides &amp; Protocols →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Chambers (No Timing Displayed) */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Consultation Chambers
            </h4>
            <div className="space-y-3 text-teal-100/85 text-xs">
              <div>
                <strong className="text-white block">{CHAMBERS[0].name}</strong>
                <span>161/A, Lake Circus, Kolabagan, Dhaka</span>
              </div>
              <div>
                <strong className="text-white block">{CHAMBERS[1].name}</strong>
                <span>North Badda, Pragati Sharani, Dhaka</span>
              </div>
              <div>
                <strong className="text-white block">{CHAMBERS[2].name}</strong>
                <span>House 16, Road 2, Dhanmondi / DC Branch</span>
              </div>
              <div className="pt-1 text-white">
                <span>Chamber &amp; WhatsApp Serial: </span>
                <strong className="text-amber-300 font-mono">+880 1712-530515 / 01712640048</strong>
              </div>
            </div>
          </div>

          {/* Col 4: Quick Portals */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              Portal Access
            </h4>
            <div className="space-y-2.5">
              <button
                onClick={() => setShowBookingModal(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-300 to-teal-200 hover:from-amber-200 hover:to-white rounded-xl transition-all cursor-pointer min-h-[42px]"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Chamber Consultation</span>
              </button>

              <button
                onClick={() => setActiveView('dashboard')}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-colors cursor-pointer min-h-[42px]"
              >
                <Activity className="w-3.5 h-3.5 text-teal-300" />
                <span>Open Clinical Dashboard</span>
              </button>

              <button
                onClick={() => setShowRoleModal(true)}
                className="w-full text-center text-[11px] text-teal-200 hover:text-white underline pt-1 cursor-pointer"
              >
                Switch Role / Login Admin Panel
              </button>
            </div>

            <div className="p-2.5 rounded-xl bg-black/25 border border-white/15 text-[11px] text-teal-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Patient Portal Secure Storage &amp; E2EE</span>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-white/15 text-teal-100/70 text-[11px] space-y-2 leading-relaxed">
          <p>
            <strong>Medical Disclaimer:</strong> The information provided on this portfolio is for educational and clinical scheduling purposes. It does not replace individualized clinical examination and radiologic confirmation by Assistant Professor Dr. Faisal Amin Ahmed (BMDC Reg: {DOCTOR_INFO.bmdcRegNumber}). For acute trauma or emergency neuro-deficits, please report immediately to the nearest emergency room.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 text-teal-100/80">
            <div>
              © 2026 Assistant Professor Dr. Faisal Amin Ahmed (Dr. Foysol Amin Ahmed)
            </div>
            <div className="flex flex-wrap gap-3">
              <span>BMDC Reg: {DOCTOR_INFO.bmdcRegNumber}</span>
              <span>·</span>
              <span>Head of Dept. Orthopedics, Border Guard Hospital</span>
              <span>·</span>
              <span>Former Consultant NITOR</span>
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-white/10 text-center text-xs text-teal-100/90">
            <span>All Rights Reserved. </span>
            <a
              href="https://www.digitalgrowerltd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber-300 hover:text-amber-200 underline decoration-amber-300/60 underline-offset-4 transition-colors"
            >
              @DGL IT
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
