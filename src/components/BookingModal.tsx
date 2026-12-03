import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DOCTOR_INFO } from '../data/initialData';
import { Appointment, ConsultationType } from '../types';
import { 
  X, 
  Clock, 
  Check, 
  FileText, 
  Download, 
  MapPin, 
  CheckCircle2, 
  Mail,
  Loader2,
  AlertCircle,
  Send
} from 'lucide-react';
import { downloadAppointmentIcs } from '../utils/calendar';
import { ServiceMiniLogo, ServiceType } from './ServiceMiniLogo';

interface EmailDispatchState {
  sending: boolean;
  delivered: boolean;
  targetEmail: string;
  message: string;
}

export const BookingModal: React.FC = () => {
  const { 
    showBookingModal, 
    setShowBookingModal, 
    chambers, 
    bookAppointment,
    setLatestNotificationEmail,
    preselectedConsultationType,
    preselectedComplaint
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [selectedChamberId, setSelectedChamberId] = useState<string>(chambers[0]?.id || 'ch-longlife');
  const [consultationType, setConsultationType] = useState<ConsultationType>('spine_consultation');
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-05');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('06:00 PM');
  
  // Patient details
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [patientAge, setPatientAge] = useState<number>(45);
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [chiefComplaint, setChiefComplaint] = useState<string>('');
  const [painDuration, setPainDuration] = useState<string>('1 to 3 months');
  const [hasScans, setHasScans] = useState<boolean>(true);
  const [priority, setPriority] = useState<'routine' | 'urgent' | 'emergency'>('routine');
  const [formError, setFormError] = useState<string>('');

  // Completed appointment & direct doctor email dispatch result
  const [bookedApt, setBookedApt] = useState<Appointment | null>(null);
  const [emailDispatch, setEmailDispatch] = useState<EmailDispatchState>({
    sending: false,
    delivered: false,
    targetEmail: DOCTOR_INFO.contactEmail,
    message: ''
  });

  // Sync preselected treatment when modal opens
  useEffect(() => {
    if (showBookingModal) {
      setConsultationType(preselectedConsultationType);
      if (preselectedComplaint) {
        setChiefComplaint(preselectedComplaint);
      }
      setFormError('');
    }
  }, [showBookingModal, preselectedConsultationType, preselectedComplaint]);

  if (!showBookingModal) return null;

  const selectedChamber = chambers.find(c => c.id === selectedChamberId) || chambers[0];

  const availableSlots = [
    { time: '05:00 PM', available: true, label: 'Available' },
    { time: '05:30 PM', available: false, label: 'Booked' },
    { time: '06:00 PM', available: true, label: 'Available' },
    { time: '06:30 PM', available: true, label: 'Available' },
    { time: '07:00 PM', available: false, label: 'Booked' },
    { time: '07:30 PM', available: true, label: 'Available' },
    { time: '08:00 PM', available: true, label: 'Available' },
    { time: '08:30 PM', available: true, label: 'Available' }
  ];

  const buildDirectMailtoUrl = (apt: Appointment) => {
    const subject = encodeURIComponent(
      `Chamber Consultation Booking [${apt.referenceCode}] - ${apt.patientName} (${apt.date} ${apt.timeSlot})`
    );
    const body = encodeURIComponent(
      `Assalamu Alaikum Assistant Professor Dr. Faisal Amin Ahmed,\n\n` +
      `New Chamber Consultation Details:\n` +
      `----------------------------------------\n` +
      `Reference Code: ${apt.referenceCode}\n` +
      `Patient Name: ${apt.patientName} (${apt.patientAge} yrs, ${apt.patientGender})\n` +
      `Phone: ${apt.patientPhone}\n` +
      `Patient Email: ${apt.patientEmail}\n` +
      `Chamber: ${selectedChamber.name} (${selectedChamber.room})\n` +
      `Date & Time: ${apt.date} at ${apt.timeSlot}\n` +
      `Service / Specialty: ${apt.consultationType}\n` +
      `Duration & Priority: ${apt.painDuration} (${apt.priority.toUpperCase()})\n` +
      `Prior MRI / X-Ray: ${apt.hasPreviousScans ? 'Yes' : 'No'}\n` +
      `Chief Complaint: ${apt.chiefComplaint}\n`
    );
    return `mailto:${DOCTOR_INFO.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleCompleteBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim() || !patientEmail.trim()) {
      setFormError('Please enter patient full name, phone number, and email address.');
      return;
    }
    setFormError('');

    const created = bookAppointment({
      patientId: 'guest',
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: patientEmail.trim(),
      patientAge,
      patientGender,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      chamberId: selectedChamber.id,
      chamberName: selectedChamber.name,
      consultationType,
      chiefComplaint: chiefComplaint.trim() || 'Consultation regarding orthopedic and spine symptoms.',
      painDuration,
      hasPreviousScans: hasScans,
      priority
    });

    setBookedApt(created);
    setStep(4);
    setEmailDispatch({
      sending: true,
      delivered: false,
      targetEmail: DOCTOR_INFO.contactEmail,
      message: `Dispatching booking directly to ${DOCTOR_INFO.contactEmail}...`
    });

    try {
      const resp = await fetch('/api/bookings/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceCode: created.referenceCode,
          patientName: created.patientName,
          patientPhone: created.patientPhone,
          patientEmail: created.patientEmail,
          patientAge: created.patientAge,
          patientGender: created.patientGender,
          date: created.date,
          timeSlot: created.timeSlot,
          chamberName: selectedChamber.name,
          chamberAddress: selectedChamber.address,
          chamberRoom: selectedChamber.room,
          consultationType: created.consultationType,
          chiefComplaint: created.chiefComplaint,
          painDuration: created.painDuration,
          priority: created.priority,
          hasPreviousScans: created.hasPreviousScans
        })
      });

      const data = await resp.json().catch(() => ({}));
      setEmailDispatch({
        sending: false,
        delivered: Boolean(data?.delivered || resp.ok),
        targetEmail: data?.targetEmail || DOCTOR_INFO.contactEmail,
        message: data?.message || `Booking routed to ${DOCTOR_INFO.contactEmail}`
      });
    } catch {
      setEmailDispatch({
        sending: false,
        delivered: false,
        targetEmail: DOCTOR_INFO.contactEmail,
        message: `Appointment confirmed. Use the button below to open your email app directly to ${DOCTOR_INFO.contactEmail}.`
      });
    }
  };

  const handleDownloadCalendar = () => {
    if (bookedApt) {
      downloadAppointmentIcs(bookedApt, selectedChamber);
    }
  };

  const resetAndClose = () => {
    setShowBookingModal(false);
    setStep(1);
    setBookedApt(null);
    setFormError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl border border-teal-200 shadow-2xl w-full max-w-2xl my-4 sm:my-8 overflow-hidden max-h-[94vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="bg-gradient-to-r from-[#073b4c] via-[#0b4f6c] to-[#0f766e] text-white px-5 sm:px-6 py-4 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] sm:text-xs text-amber-300 font-bold tracking-wide truncate">
              {DOCTOR_INFO.name} · BMDC REG: {DOCTOR_INFO.bmdcRegNumber}
            </div>
            <h3 className="text-base sm:text-lg font-extrabold truncate">
              Book Chamber Consultation
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 text-teal-100 hover:text-white rounded-xl hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-teal-50/70 border-b border-teal-100 px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] sm:text-xs font-semibold text-slate-500 shrink-0 overflow-x-auto gap-2">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step >= 1 ? 'bg-teal-600 text-white' : 'bg-slate-200'}`}>1</span>
            <span className={step === 1 ? 'text-slate-900 font-bold' : ''}>Chamber</span>
          </div>
          <span className="text-slate-300">/</span>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step >= 2 ? 'bg-teal-600 text-white' : 'bg-slate-200'}`}>2</span>
            <span className={step === 2 ? 'text-slate-900 font-bold' : ''}>Date &amp; Time</span>
          </div>
          <span className="text-slate-300">/</span>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step >= 3 ? 'bg-teal-600 text-white' : 'bg-slate-200'}`}>3</span>
            <span className={step === 3 ? 'text-slate-900 font-bold' : ''}>Details</span>
          </div>
          <span className="text-slate-300">/</span>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>4</span>
            <span className={step === 4 ? 'text-emerald-700 font-bold' : ''}>Confirmed</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {/* STEP 1: Chamber & Type */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Select Consultation Specialty
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'spine_consultation', label: 'Spine & Sciatica (PID/PLID)', type: 'spine' as ServiceType },
                    { id: 'trauma_fracture', label: 'Trauma & Fractures', type: 'trauma' as ServiceType },
                    { id: 'joint_replacement', label: 'Hip & Knee Replacement', type: 'joint' as ServiceType },
                    { id: 'second_opinion', label: 'Arthroscopy (ACL/PCL)', type: 'arthroscopy' as ServiceType },
                    { id: 'telemedicine', label: 'Joint, Neck & Back Pain', type: 'pain' as ServiceType },
                    { id: 'post_op_review', label: 'Post-Op Follow-Up', type: 'rehab' as ServiceType }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setConsultationType(t.id as ConsultationType)}
                      className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all flex items-center gap-2.5 cursor-pointer min-h-[48px] ${
                        consultationType === t.id
                          ? 'border-teal-500 bg-teal-50/80 text-teal-950 ring-1 ring-teal-500/20'
                          : 'border-slate-200 text-slate-700 hover:border-teal-200 bg-white'
                      }`}
                    >
                      <ServiceMiniLogo type={t.type} size="sm" />
                      <span className="leading-tight">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Select Hospital / Chamber Location
                </label>
                <div className="space-y-3">
                  {chambers.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedChamberId(c.id)}
                      className={`p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedChamberId === c.id
                          ? 'border-teal-500 bg-teal-50/60 shadow-xs ring-1 ring-teal-500/20'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          {c.image && (
                            <img
                              src={c.image}
                              alt={c.name}
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover object-top border border-slate-200 shrink-0 mt-0.5"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900">{c.name}</div>
                            <div className="text-xs text-teal-700 font-semibold mt-0.5">{c.hospital}</div>
                            <div className="text-xs text-slate-500 mt-1 flex items-start gap-1">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                              <span>{c.address} · {c.room}</span>
                            </div>
                            <div className="text-xs text-slate-600 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                              <span>Days: {c.days.slice(0, 3).join(', ')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded">
                            ৳{c.consultationFee}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 rounded-xl transition-all cursor-pointer min-h-[44px]"
                >
                  Continue to Schedule Slot
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Date & Slot Picker */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Select Consultation Date
                  </label>
                  <span className="text-xs text-teal-700 font-semibold">
                    {selectedChamber.name}
                  </span>
                </div>
                <input
                  type="date"
                  min="2026-12-01"
                  max="2027-06-30"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Real-Time Availability Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedTimeSlot(slot.time)}
                      className={`p-3 rounded-xl border text-center transition-all min-h-[54px] ${
                        !slot.available
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-60'
                          : selectedTimeSlot === slot.time
                          ? 'border-teal-600 bg-teal-600 text-white font-bold shadow-xs cursor-pointer'
                          : 'border-slate-200 bg-white hover:border-teal-300 text-slate-800 cursor-pointer'
                      }`}
                    >
                      <div className="text-xs font-mono font-semibold">{slot.time}</div>
                      <div className={`text-[10px] mt-0.5 ${selectedTimeSlot === slot.time ? 'text-teal-100' : (slot.available ? 'text-emerald-600' : 'text-slate-400')}`}>
                        {slot.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-100 text-xs text-teal-900 flex items-start gap-2">
                <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>
                  Consultations are allocated 20–30 minutes per patient for physical examination and MRI/X-Ray review.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 min-h-[44px]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 rounded-xl transition-all cursor-pointer min-h-[44px]"
                >
                  Continue to Patient Info
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Information & Clinical Triage */}
          {step === 3 && (
            <form onSubmit={handleCompleteBooking} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Mohammad Tariqul Islam"
                    className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="e.g. 01712-XXXXXX"
                    className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="e.g. patient@gmail.com"
                    className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Age &amp; Gender
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      max="110"
                      value={patientAge}
                      onChange={(e) => setPatientAge(Number(e.target.value))}
                      className="w-16 px-2 py-2.5 text-xs bg-white border border-slate-300 rounded-xl"
                    />
                    <select
                      value={patientGender}
                      onChange={(e) => setPatientGender(e.target.value as 'Male' | 'Female' | 'Other')}
                      className="flex-1 px-2 py-2.5 text-xs bg-white border border-slate-300 rounded-xl"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Chief Complaint / Main Symptom *
                </label>
                <textarea
                  rows={2}
                  required
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="e.g. Knee ACL ligament tear / Cervical PID / Lower back pain..."
                  className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pain Duration
                  </label>
                  <select
                    value={painDuration}
                    onChange={(e) => setPainDuration(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl"
                  >
                    <option value="Acute (Less than 1 week)">Acute (Less than 1 week)</option>
                    <option value="1 to 4 weeks">1 to 4 weeks</option>
                    <option value="1 to 3 months">1 to 3 months</option>
                    <option value="Chronic (> 6 months)">Chronic (&gt; 6 months)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Severity &amp; Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as 'routine' | 'urgent' | 'emergency')}
                    className="w-full px-3 py-2.5 text-xs bg-white border border-slate-300 rounded-xl"
                  >
                    <option value="routine">Routine Consultation</option>
                    <option value="urgent">Urgent (Severe Pain / Weakness)</option>
                    <option value="emergency">Emergency Trauma / Red Flag</option>
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={hasScans}
                    onChange={(e) => setHasScans(e.target.checked)}
                    className="rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span>I have previous MRI, CT, or X-Ray films to bring to the chamber</span>
                </label>
              </div>

              <div className="p-3 rounded-xl bg-sky-50 border border-sky-100 text-[11px] text-sky-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                <span>
                  Upon confirmation, your booking details will be dispatched directly to{' '}
                  <strong className="font-mono">{DOCTOR_INFO.contactEmail}</strong>.
                </span>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-slate-100 gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 min-h-[44px]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl shadow-sm transition-all cursor-pointer min-h-[44px]"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Confirm &amp; Send to Doctor Email</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success & Direct Email Confirmation to dr.faisalamin2025@gmail.com */}
          {step === 4 && bookedApt && (
            <div className="text-center space-y-5 py-2">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-extrabold text-slate-900">
                  Appointment Confirmed!
                </h4>
                <div className="text-xs text-slate-500">
                  Booking Reference: <span className="font-mono font-bold text-teal-800">{bookedApt.referenceCode}</span>
                </div>
              </div>

              {/* Live Dispatch Status to dr.faisalamin2025@gmail.com */}
              <div className={`p-3.5 rounded-xl border text-xs flex items-center justify-center gap-2 max-w-lg mx-auto ${
                emailDispatch.sending
                  ? 'bg-sky-50 border-sky-200 text-sky-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}>
                {emailDispatch.sending ? (
                  <Loader2 className="w-4 h-4 animate-spin text-sky-600 shrink-0" />
                ) : (
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                <span className="font-medium text-left">
                  {emailDispatch.sending
                    ? `Sending consultation details directly to ${DOCTOR_INFO.contactEmail}...`
                    : emailDispatch.message}
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-2 max-w-lg mx-auto">
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Patient:</span>
                  <span className="font-semibold text-slate-900 text-right">{bookedApt.patientName}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Date &amp; Time:</span>
                  <span className="font-bold text-teal-800 text-right">{bookedApt.date} at {bookedApt.timeSlot}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Chamber:</span>
                  <span className="font-medium text-slate-800 text-right">{selectedChamber.name}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Doctor Email Desk:</span>
                  <span className="font-mono font-bold text-teal-700 text-right">{DOCTOR_INFO.contactEmail}</span>
                </div>
              </div>

              {/* Action Buttons: Direct Email App, Calendar ICS, Email Preview, Done */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <a
                  href={buildDirectMailtoUrl(bookedApt)}
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500 rounded-xl shadow-xs transition-all min-h-[42px]"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>Send Direct Email ({DOCTOR_INFO.contactEmail})</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCalendar}
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl shadow-xs transition-colors cursor-pointer min-h-[42px]"
                >
                  <Download className="w-3.5 h-3.5 text-teal-600" />
                  <span>Save .ICS Calendar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLatestNotificationEmail(bookedApt);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-teal-900 bg-teal-100 hover:bg-teal-200 rounded-xl transition-colors cursor-pointer min-h-[42px]"
                >
                  <FileText className="w-3.5 h-3.5 text-teal-700" />
                  <span>View Confirmation Slip</span>
                </button>

                <button
                  type="button"
                  onClick={resetAndClose}
                  className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer min-h-[42px]"
                >
                  <span>Done</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
