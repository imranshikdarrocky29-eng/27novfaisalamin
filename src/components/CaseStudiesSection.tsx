import React from 'react';
import { useApp } from '../context/AppContext';
import { CLINICAL_IMAGES } from '../data/treatmentImages';
import { 
  CheckCircle, 
  Clock, 
  UserCheck, 
  Calendar 
} from 'lucide-react';
import { ServiceMiniLogo } from './ServiceMiniLogo';

export const CaseStudiesSection: React.FC = () => {
  const { setShowBookingModal } = useApp();

  const caseStudies = [
    {
      title: 'L4-L5 High-Grade Spondylolisthesis & Disc Prolapse (PLID)',
      patientInfo: '48-Year-Old Banker · Chronic Sciatica',
      diagnosis: 'Grade II Isthmic Spondylolisthesis with Left L5 Nerve Root Compression',
      procedure: 'Minimally Invasive Transforaminal Lumbar Interbody Fusion (MIS-TLIF)',
      image: CLINICAL_IMAGES.spine,
      department: 'spine' as const,
      accent: 'from-sky-600 to-cyan-600',
      outcomes: [
        'Pain VAS dropped from 9/10 to 1/10',
        'Walking unaided on Post-Op Day 1',
        'Returned to office desk duties in 4 weeks'
      ],
      quote: 'I had been bed-bound for three months, terrified of paralysis. Assistant Professor Dr. Faisal explained the microscopic surgery with total clarity. Within 24 hours of surgery, my leg shooting pain was completely gone.',
      author: 'Mohammad Tariqul Islam',
      location: 'Mirpur, Dhaka'
    },
    {
      title: 'Keyhole ACL Ligament Tear & Complex Tibial Fracture Trauma',
      patientInfo: '34-Year-Old Engineer · High-Velocity Polytrauma',
      diagnosis: 'AO 42-B2 Comminuted Tibial Fracture & Anterior Cruciate Ligament Tear',
      procedure: 'Closed Interlocking Nailing & Arthroscopic ACL Reconstruction',
      image: CLINICAL_IMAGES.arthroscopy,
      department: 'arthroscopy' as const,
      accent: 'from-indigo-600 to-violet-600',
      outcomes: [
        'Stabilization within 4 hours of trauma triage',
        '100% anatomical knee & limb alignment restored',
        'Full fracture union and sports mobility restored'
      ],
      quote: 'After the road accident, other clinics suggested prolonged traction. Dr. Faisal performed minimally invasive nailing and keyhole ligament repair. My fracture healed cleanly and I walk without a limp.',
      author: 'Zubair Hossain',
      location: 'Gulshan, Dhaka'
    },
    {
      title: 'Grade IV Bilateral Knee Osteoarthritis with Severe Varus Deformity',
      patientInfo: '62-Year-Old Teacher · Severe Arthritis',
      diagnosis: 'Bilateral End-Stage Knee Osteoarthritis with 14° Fixed Varus Deformity',
      procedure: 'Subvastus Muscle-Sparing Total Knee Replacement (TKA)',
      image: CLINICAL_IMAGES.joint,
      department: 'joint' as const,
      accent: 'from-teal-600 to-emerald-600',
      outcomes: [
        'Neutral mechanical axis fully restored',
        'Active knee flexion achieved 115° pain-free',
        'Independent stair climbing at 5 weeks'
      ],
      quote: 'Living in constant arthritis pain made me believe I would never walk freely again. Dr. Faisal’s gentle counseling and precision knee replacement restored my independence.',
      author: 'Mrs. Shirin Sultana',
      location: 'Uttara, Dhaka'
    }
  ];

  return (
    <section id="cases" className="relative py-16 sm:py-20 overflow-hidden text-white border-b-4 border-cyan-400/75">
      {/* Full-bleed Spine Surgery & MRI Instrumentation Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CLINICAL_IMAGES.spine}
          alt="Spine Surgery & MRI Background"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d2240]/86 via-[#133359]/80 to-[#0f485c]/84" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-950 bg-gradient-to-r from-cyan-300 to-teal-200 px-3 py-1 rounded-lg tracking-wide uppercase mb-3 shadow-xs">
              <span>03</span>
              <span>·</span>
              <span>Clinical Evidence &amp; Surgical Outcomes</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Case Highlights &amp; Patient Restorations
            </h2>
            <p className="mt-2.5 text-cyan-100/90 text-sm sm:text-base leading-relaxed">
              Every surgical intervention is planned with 3D radiology reconstruction, biological 
              tissue preservation, and early mobilization protocols.
            </p>
          </div>

          <button
            onClick={() => setShowBookingModal(true)}
            className="flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-200 to-teal-200 hover:from-amber-200 hover:to-white rounded-xl shadow-lg transition-all whitespace-nowrap self-start md:self-auto shrink-0 cursor-pointer min-h-[44px]"
          >
            <Calendar className="w-4 h-4 text-slate-950 shrink-0" />
            <span>Request Surgical Evaluation</span>
          </button>
        </div>

        {/* Case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((item, idx) => (
            <div
              key={item.title}
              className="bg-gradient-to-b from-white to-sky-50/90 text-slate-900 rounded-2xl border-2 border-cyan-300/40 overflow-hidden flex flex-col justify-between shadow-xl hover:border-amber-300 transition-all"
            >
              <div>
                {/* Clinical Photography Header */}
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2 min-w-0">
                      <ServiceMiniLogo type={item.department} size="sm" />
                      <span className="text-xs font-mono font-bold text-amber-200">
                        Case 0{idx + 1}
                      </span>
                    </div>
                    <span className="text-[11px] text-white/90 font-medium truncate max-w-[180px]">
                      {item.patientInfo}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <div className="text-xs text-slate-600 space-y-1">
                    <div><strong className="text-slate-800">Diagnosis:</strong> {item.diagnosis}</div>
                    <div><strong className="text-teal-700">Procedure:</strong> {item.procedure}</div>
                  </div>

                  {/* Outcome Metrics */}
                  <div className="bg-teal-50/70 rounded-xl p-3.5 space-y-2 border border-teal-100">
                    <div className="text-xs font-bold text-teal-950 flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>Documented Outcomes</span>
                    </div>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {item.outcomes.map((out, oIdx) => (
                        <li key={oIdx} className="flex items-start gap-1.5">
                          <span className="text-teal-600 font-bold">·</span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Patient Quote */}
                  <blockquote className="text-xs text-slate-600 italic leading-relaxed">
                    "{item.quote}"
                  </blockquote>
                </div>
              </div>

              {/* Attributable Author */}
              <div className="px-5 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-[11px]">
                    <UserCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{item.author}</div>
                    <div className="text-[11px] text-slate-500">{item.location}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>Recovered</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
