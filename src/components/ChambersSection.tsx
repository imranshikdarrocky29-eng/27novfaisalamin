import React from 'react';
import { useApp } from '../context/AppContext';
import { CLINICAL_IMAGES } from '../data/treatmentImages';
import { 
  Calendar, 
  Phone,
  MapPin
} from 'lucide-react';

export const ChambersSection: React.FC = () => {
  const { chambers, setShowBookingModal } = useApp();

  const headerGradients = [
    'from-teal-600 to-cyan-600',
    'from-sky-600 to-indigo-600',
    'from-emerald-600 to-teal-700'
  ];

  return (
    <section id="chambers" className="relative py-16 sm:py-20 overflow-hidden border-b-4 border-emerald-400/75">
      {/* Full-bleed Joint Arthroplasty & Orthopedic Care Photographic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CLINICAL_IMAGES.joint}
          alt="Orthopedic Joint Arthroplasty Care Background"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/82 via-teal-100/78 to-cyan-100/82" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-gradient-to-r from-emerald-700 to-teal-700 px-3 py-1 rounded-lg tracking-wide uppercase mb-3 shadow-xs">
            <span>04</span>
            <span>·</span>
            <span>Practice Locations &amp; Chambers</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Consultation Chambers
          </h2>
          <p className="mt-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
            Consultations are arranged with dedicated appointments to avoid overcrowding. Book online 
            to receive instant confirmation dispatched directly to the doctor&apos;s chamber desk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {chambers.map((chamber, idx) => (
            <div
              key={chamber.id}
              className="rounded-2xl border-2 border-teal-200 overflow-hidden bg-gradient-to-b from-white/95 to-emerald-50/80 flex flex-col justify-between hover:border-teal-400 transition-all shadow-lg"
            >
              <div>
                {chamber.image && (
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={chamber.image}
                      alt={chamber.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs gap-2">
                      <span className="font-bold text-white truncate drop-shadow-xs">{chamber.room}</span>
                      <span className="text-xs font-mono font-bold text-amber-200 bg-slate-950/75 px-2.5 py-0.5 rounded-lg border border-amber-300/30 shrink-0">
                        ৳{chamber.consultationFee} BDT
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                      {chamber.name}
                    </h3>
                    <div className="text-xs font-semibold text-teal-700 mt-0.5">
                      {chamber.hospital}
                    </div>
                    <div className="text-xs text-slate-500 mt-1.5 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{chamber.address}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700 pt-3 border-t border-slate-100">
                    <div className="flex items-start gap-2">
                      <Calendar className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span className="font-medium">
                        Days: {chamber.days.join(', ')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Serial: <strong className="font-mono text-slate-900">{chamber.phone}</strong></span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <button
                  onClick={() => setShowBookingModal(true)}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r ${headerGradients[idx % headerGradients.length]} rounded-xl shadow-xs hover:opacity-95 transition-opacity cursor-pointer min-h-[44px]`}
                >
                  <Calendar className="w-4 h-4 text-white shrink-0" />
                  <span>Book at this Chamber</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
