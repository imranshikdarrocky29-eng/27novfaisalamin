import { ConsultationType } from '../types';
import { ServiceType } from '../components/ServiceMiniLogo';
import { CLINICAL_IMAGES, MINI_CLINICAL_IMAGES } from './treatmentImages';

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentServiceItem {
  id: string;
  bnTitle: string;
  enTitle: string;
  shortMenuLabel: string;
  department: ServiceType;
  departmentLabel: string;
  consultationType: ConsultationType;
  image: string;
  miniImage: string;
  imageAlt: string;
  accentGradient: string;
  borderAccent: string;
  badgeTextColor: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
  // SEO & Dedicated Service Page Content
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  detailedOverview: string;
  bnOverview: string;
  symptoms: string[];
  treatmentApproach: string[];
  recoveryTimeline: string;
  faqs: TreatmentFAQ[];
}

export const DOCTOR_TREATMENTS_CATALOG: TreatmentServiceItem[] = [
  {
    id: 'trt-acl-pcl',
    bnTitle: 'না কেটে আর্থোস্কপির মাধ্যমে হাঁটুর ছিড়ে যাওয়া লিগামেন্টের (ACL / PCL, LCL / MCL) অপারেশন',
    enTitle: 'Keyhole Arthroscopic Knee Ligament Reconstruction (ACL / PCL, LCL / MCL)',
    shortMenuLabel: 'Arthroscopic ACL / PCL Surgery',
    department: 'arthroscopy',
    departmentLabel: 'Arthroscopy & Sports',
    consultationType: 'second_opinion',
    image: CLINICAL_IMAGES.arthroscopy,
    miniImage: MINI_CLINICAL_IMAGES.arthroscopy,
    imageAlt: 'Arthroscopic keyhole knee ligament surgery for ACL, PCL, LCL, and MCL reconstruction in Dhaka',
    accentGradient: 'from-indigo-600 to-violet-600',
    borderAccent: 'border-indigo-200 hover:border-indigo-400',
    badgeTextColor: 'text-indigo-700',
    summary: 'Minimal-incision optical arthroscopy to repair torn knee ligaments without large open surgical cuts, preserving joint stability and rapid return to walking.',
    highlights: ['No large surgical cut (Keyhole)', 'ACL / PCL / LCL / MCL repair', 'Ganga Hospital & PICASI-APKS protocol'],
    featured: true,
    seoTitle: 'Best Arthroscopic ACL & PCL Knee Ligament Surgery in Dhaka | Dr. Faisal Amin Ahmed',
    seoDescription: 'Keyhole arthroscopic knee ligament reconstruction (ACL, PCL, LCL, MCL) without open cuts in Dhaka by Assistant Professor Dr. Faisal Amin Ahmed (BMDC Reg: A-48557).',
    seoKeywords: ['ACL reconstruction surgery Dhaka', 'PCL tear treatment Bangladesh', 'arthroscopic knee surgery Dhaka', 'best sports medicine doctor Dhaka', 'knee ligament operation Bangladesh'],
    detailedOverview: 'Anterior Cruciate Ligament (ACL), Posterior Cruciate Ligament (PCL), and collateral ligament (LCL/MCL) injuries frequently occur during football, cricket, sudden twisting, or motorcycle accidents. Trained at Ganga Hospital (India) and PICASI-APKS, Assistant Professor Dr. Faisal Amin Ahmed performs all-inside keyhole knee arthroscopy using a high-definition fiber-optic camera through tiny 4mm portals—eliminating large open scars and minimizing post-operative pain.',
    bnOverview: 'ফুটবল, ক্রিকেট বা মোটরসাইকেল দুর্ঘটনায় হাঁটুর লিগামেন্ট (ACL / PCL, LCL / MCL) ছিঁড়ে গেলে বড় কোনো কাটাছেঁড়া ছাড়াই অত্যাধুনিক আর্থোস্কপি ক্যামেরার সাহায্যে মাত্র ৪ মি.মি. ছিদ্র দিয়ে সফল লিগামেন্ট রিকনস্ট্রাকশন অপারেশন করা হয়। এতে রক্তপাত কম হয় এবং রোগী দ্রুত স্বাভাবিক হাঁটাচলা ও খেলাধুলায় ফিরতে পারেন।',
    symptoms: [
      'হাঁটু ঘুরে যাওয়া বা হঠাৎ শক্তি হারিয়ে ফেলা (Knee buckling or giving way)',
      'আঘাতের পর হাঁটু ফুলে যাওয়া ও তীব্র ব্যথা (Immediate knee swelling & hemarthrosis)',
      'সিঁড়ি দিয়ে নামতে বা দৌড়াতে হাঁটুতে অস্থিরতা অনুভব করা (Instability on stairs or pivoting)',
      'হাঁটু ভাঁজ বা সোজা করতে আটকে যাওয়া (Joint locking from associated meniscus tear)'
    ],
    treatmentApproach: [
      'Clinical Lachman & Pivot-Shift testing combined with 1.5T/3T Knee MRI evaluation',
      'Anatomic arthroscopic ACL/PCL reconstruction using autograft hamstring or peroneus tendon',
      'Simultaneous meniscal tear suture repair to protect long-term knee cartilage',
      'Rigid suspensory cortical button & bio-absorbable interference screw fixation'
    ],
    recoveryTimeline: 'Assisted walking begins within 24–48 hours after keyhole surgery. Full range-of-motion physiotherapy runs from weeks 2–8, returning to jogging around 3–4 months and competitive sports at 6–9 months.',
    faqs: [
      {
        question: 'Is open surgery required for a complete ACL tear?',
        answer: 'No. Modern arthroscopic ACL reconstruction is done entirely through tiny keyhole portals without cutting open the knee joint.'
      },
      {
        question: 'When can I walk after ACL arthroscopy?',
        answer: 'Most patients stand and walk with knee brace support the very next day following surgery.'
      }
    ]
  },
  {
    id: 'trt-spine-pid-plid',
    bnTitle: 'মেরুদণ্ডের ডিস্ক প্রলাপস (Cervical PID, PLID), মেরুদণ্ডের হাড় সরে যাওয়া (Spondylolisthesis) ও আঘাতজনিত হাড় ভেঙ্গে যাওয়া (Compression / Burst Fracture) অপারেশন',
    enTitle: 'Spine Disc Prolapse (Cervical PID, PLID), Spondylolisthesis & Spinal Fracture Surgery',
    shortMenuLabel: 'Spine PID / PLID & Fracture',
    department: 'spine',
    departmentLabel: 'Orthopedic Spine Surgery',
    consultationType: 'spine_consultation',
    image: CLINICAL_IMAGES.spine,
    miniImage: MINI_CLINICAL_IMAGES.spine,
    imageAlt: 'Microscopic spine surgery for Cervical PID, PLID, Spondylolisthesis, and vertebral fracture stabilization in Bangladesh',
    accentGradient: 'from-sky-600 to-cyan-600',
    borderAccent: 'border-sky-200 hover:border-sky-400',
    badgeTextColor: 'text-sky-700',
    summary: 'Precision Swiss-standard microsurgical decompression, MIS-TLIF fusion, and spinal stabilization for disc prolapse, slipped vertebra, and spinal fractures.',
    highlights: ['Cervical PID & Lumbar PLID', 'Spondylolisthesis stabilization', 'Compression & Burst Fracture surgery'],
    featured: true,
    seoTitle: 'Best Spine Surgeon in Dhaka | PLID, Cervical PID & Spondylolisthesis Treatment Bangladesh',
    seoDescription: 'Minimally invasive PLID, Cervical PID, Spondylolisthesis, and Compression/Burst Spine Fracture surgery in Dhaka by Swiss Spine Diploma holder Dr. Faisal Amin Ahmed.',
    seoKeywords: ['PLID treatment in Dhaka', 'best spine surgeon in Bangladesh', 'cervical PID surgery Dhaka', 'spondylolisthesis specialist Bangladesh', 'spine fracture surgery Kolabagan'],
    detailedOverview: 'Prolapsed Lumbar Intervertebral Disc (PLID), Cervical PID, Spondylolisthesis (vertebral slippage), and traumatic Compression or Burst Fractures compress delicate spinal nerves, causing severe radiating pain, limb numbness, or weakness. Holding a Diploma in Spine Surgery (Switzerland) and AO Spine training, Dr. Faisal Amin Ahmed utilizes high-magnification microsurgical decompression and Minimally Invasive TLIF (MIS-TLIF) fixation to free trapped nerve roots safely.',
    bnOverview: 'মেরুদণ্ডের ডিস্ক সরে গিয়ে নার্ভে চাপ সৃষ্টি করলে (PLID / Cervical PID), হাড় সরে গেলে (Spondylolisthesis) অথবা দুর্ঘটনায় মেরুদণ্ডের হাড় ভেঙ্গে গেলে (Compression/Burst Fracture) সুইস স্পাইন সার্জারির আধুনিক মাইক্রোস্কোপিক ও মিনিমালি ইনভেসিভ পদ্ধতিতে নিরাপদে নার্ভ ডিকমপ্রেশন ও স্পাইনাল ফিক্সেশন করা হয়।',
    symptoms: [
      'কোমর থেকে পায়ে অথবা ঘাড় থেকে হাতে তীব্র ব্যথা ছড়িয়ে পড়া (Sciatica / Cervical radiculopathy)',
      'হাত বা পায়ে ঝিনঝিন করা, অবশ ভাব বা শক্তি কমে যাওয়া (Numbness, tingling or foot drop)',
      'কিছুক্ষণ হাঁটলে পা ভারী হয়ে আসা (Neurogenic claudication)',
      'দুর্ঘটনা বা পড়ে যাওয়ার পর মেরুদণ্ডে তীব্র ব্যথা ও নড়াচড়ায় অক্ষমতা (Traumatic spinal instability)'
    ],
    treatmentApproach: [
      'Targeted non-surgical epidural blocks & guided decompression physiotherapy for early cases',
      'Microscopic Lumbar Discectomy & Anterior Cervical Discectomy with Fusion (ACDF)',
      'Minimally Invasive Transforaminal Lumbar Interbody Fusion (MIS-TLIF) for Spondylolisthesis',
      'Pedicle screw stabilization & kyphoplasty for spinal Compression and Burst Fractures'
    ],
    recoveryTimeline: 'Patients typically sit up and walk with spinal brace support within 24 hours of microsurgical decompression, returning to light office work in 2–4 weeks.',
    faqs: [
      {
        question: 'Does every PLID or Cervical PID case need surgery?',
        answer: 'No. Over 80% of early disc prolapse cases improve with structured posture therapy, neuropathic medication, and targeted spine pain blocks. Surgery is recommended only when severe nerve compression or weakness persists.'
      },
      {
        question: 'Is spine surgery safe against paralysis risk?',
        answer: 'Yes. Using modern microscopic magnification and Swiss AO Spine surgical precision, nerve root decompression is performed safely with high success rates.'
      }
    ]
  },
  {
    id: 'trt-arthritis',
    bnTitle: 'বাত ব্যথা বা আর্থ্রাইটিস',
    enTitle: 'Arthritis & Rheumatic Joint Pain Management',
    shortMenuLabel: 'Arthritis (বাত ব্যথা)',
    department: 'joint',
    departmentLabel: 'Joint & Arthritis Care',
    consultationType: 'joint_replacement',
    image: CLINICAL_IMAGES.joint,
    miniImage: MINI_CLINICAL_IMAGES.joint,
    imageAlt: 'Arthritis and rheumatic joint inflammation orthopedic treatment in Dhaka',
    accentGradient: 'from-teal-600 to-emerald-600',
    borderAccent: 'border-teal-200 hover:border-teal-400',
    badgeTextColor: 'text-teal-700',
    summary: 'Targeted medical therapy, cartilage-preserving joint injections, and biomechanical rehabilitation for osteoarthritis and inflammatory arthritis.',
    highlights: ['Osteoarthritis & Rheumatoid care', 'Cartilage preservation', 'Pain-free mobility planning'],
    seoTitle: 'Arthritis & Joint Pain Specialist in Dhaka | Osteoarthritis Care Bangladesh',
    seoDescription: 'Advanced orthopedic treatment for osteoarthritis, rheumatoid arthritis, and knee/hip joint stiffness in Dhaka by Assistant Professor Dr. Faisal Amin Ahmed.',
    seoKeywords: ['arthritis specialist doctor Dhaka', 'knee osteoarthritis treatment Bangladesh', 'rheumatoid joint pain Dhaka', 'joint preservation therapy'],
    detailedOverview: 'Osteoarthritis, rheumatoid arthritis, and gouty arthropathy gradually wear away protective joint cartilage, leading to chronic stiffness, swelling, and difficulty walking or praying. We evaluate cartilage integrity via weight-bearing X-rays and blood inflammatory markers to deliver a personalized step-wise plan ranging from chondro-protective therapy and viscosupplementation to joint reconstruction when needed.',
    bnOverview: 'বয়সজনিত হাড় ক্ষয় (Osteoarthritis) কিংবা বাত ব্যথার কারণে জয়েন্ট ফুলে যাওয়া, সকালবেলা শরীর শক্ত হয়ে থাকা এবং হাঁটাচলা ও নামাজ পড়ায় কষ্ট হলে সঠিক রোগ নির্ণয়, কার্টিলেজ সুরক্ষা ও আধুনিক চিকিৎসার মাধ্যমে দীর্ঘমেয়াদি আরাম নিশ্চিত করা হয়।',
    symptoms: [
      'সকালে ঘুম থেকে ওঠার পর জয়েন্ট শক্ত হয়ে থাকা (Morning joint stiffness)',
      'হাঁটু বা কোমরের জয়েন্ট ফুলে যাওয়া ও কটকট শব্দ হওয়া (Joint swelling & crepitus)',
      'সিঁড়ি ভাঙতে বা নিচে বসতে তীব্র ব্যথা (Pain climbing stairs or squatting)',
      'হাঁটু ধীরে ধীরে বাঁকা হয়ে যাওয়া (Progressive varus/valgus deformity)'
    ],
    treatmentApproach: [
      'Weight-bearing digital radiograph & inflammatory biomarker screening',
      'Hyaluronic acid viscosupplementation & PRP regenerative joint injections',
      'DMARD & targeted anti-inflammatory protocols for rheumatic flares',
      'Quadriceps strengthening & unloading orthotic footwear guidance'
    ],
    recoveryTimeline: 'Non-surgical arthritis relief protocols typically reduce pain and improve walking distance within 2–4 weeks.',
    faqs: [
      {
        question: 'Can arthritis be managed without joint replacement surgery?',
        answer: 'Early and moderate arthritis responds very well to targeted physiotherapy, weight optimization, and lubricating joint injections.'
      }
    ]
  },
  {
    id: 'trt-bone-joint-pain',
    bnTitle: 'হাড়ের জয়েন্টে ব্যথা',
    enTitle: 'Bone & Joint Pain Evaluation',
    shortMenuLabel: 'Bone & Joint Pain',
    department: 'pain',
    departmentLabel: 'Pain & Rehabilitation',
    consultationType: 'telemedicine',
    image: CLINICAL_IMAGES.painPhysio,
    miniImage: MINI_CLINICAL_IMAGES.pain,
    imageAlt: 'Orthopedic bone and joint pain clinic evaluation and pain intervention',
    accentGradient: 'from-amber-500 to-orange-600',
    borderAccent: 'border-amber-200 hover:border-amber-400',
    badgeTextColor: 'text-amber-700',
    summary: 'Root-cause radiographic and clinical diagnosis of persistent hip, knee, elbow, or wrist joint discomfort with personalized relief plans.',
    highlights: ['Ultrasound & X-Ray review', 'Targeted joint therapy', 'Non-surgical & surgical options'],
    seoTitle: 'Bone & Joint Pain Doctor in Dhaka | Orthopedic Pain Specialist Bangladesh',
    seoDescription: 'Comprehensive diagnosis and interventional treatment for chronic bone, hip, knee, elbow, and wrist joint pain in Kolabagan & North Badda, Dhaka.',
    seoKeywords: ['bone pain doctor Dhaka', 'joint pain specialist Kolabagan', 'osteoporosis treatment Dhaka', 'interventional pain management Bangladesh'],
    detailedOverview: 'Chronic bone and joint pain can stem from vitamin D deficiency, osteoporosis, early avascular necrosis (AVN), tendinitis, or mechanical cartilage wear. Holding a specialized Fellowship in Pain Management & Spine Intervention (India), Dr. Faisal Amin Ahmed conducts precision diagnostic screening to treat the underlying cause rather than masking symptoms with temporary painkillers.',
    bnOverview: 'শরীরের বিভিন্ন হাড় ও জয়েন্টে ব্যথা, হাড় ক্ষয় বা অস্টিওপরোসিস, ভিটামিন ডি-এর ঘাটতি কিংবা টেন্ডনের প্রদাহ নির্ভুলভাবে পরীক্ষা করে দীর্ঘস্থায়ী ব্যথামুক্ত জীবনের জন্য আধুনিক চিকিৎসা সেবা প্রদান করা হয়।',
    symptoms: [
      'শরীরের বিভিন্ন অস্থিসন্ধিতে দীর্ঘদিনের চাপা ব্যথা (Persistent aching in multiple joints)',
      'কাজকর্ম বা ভারী জিনিস তোলার পর জয়েন্টে তীব্র ব্যথা',
      'হাড় দুর্বল হয়ে যাওয়া ও সামান্য আঘাতে হাড় ভাঙার ঝুঁকি (Osteoporotic fragility)'
    ],
    treatmentApproach: [
      'DEXA bone density, serum calcium, Vitamin D & uric acid profiling',
      'Ultrasound-guided joint & bursa pain relief injections',
      'Bone-strengthening therapy & posture ergonomics correction'
    ],
    recoveryTimeline: 'Patients usually experience noticeable pain reduction within 1–3 weeks of initiating targeted treatment.',
    faqs: [
      {
        question: 'Is long-term painkiller usage safe for joint pain?',
        answer: 'No. Unsupervised NSAID painkillers harm kidneys and stomach lining. Identifying and treating the exact cause eliminates dependency on daily painkillers.'
      }
    ]
  },
  {
    id: 'trt-frozen-shoulder',
    bnTitle: 'ফ্রোজেন শোল্ডার',
    enTitle: 'Frozen Shoulder (Adhesive Capsulitis)',
    shortMenuLabel: 'Frozen Shoulder',
    department: 'pain',
    departmentLabel: 'Shoulder & Pain Care',
    consultationType: 'telemedicine',
    image: CLINICAL_IMAGES.painPhysio,
    miniImage: MINI_CLINICAL_IMAGES.pain,
    imageAlt: 'Frozen shoulder adhesive capsulitis recovery and physiotherapy care',
    accentGradient: 'from-orange-500 to-rose-500',
    borderAccent: 'border-orange-200 hover:border-orange-400',
    badgeTextColor: 'text-orange-700',
    summary: 'Structured capsular release exercises, ultrasound-guided intra-articular relief, and arthroscopic manipulation to restore overhead arm movement.',
    highlights: ['Stiff shoulder release', 'Night pain relief', 'Guided mobility physiotherapy'],
    seoTitle: 'Frozen Shoulder Treatment in Dhaka | Adhesive Capsulitis Specialist',
    seoDescription: 'Effective frozen shoulder (adhesive capsulitis) treatment with targeted shoulder blocks, physiotherapy & arthroscopic capsular release in Dhaka.',
    seoKeywords: ['frozen shoulder doctor Dhaka', 'shoulder pain specialist Bangladesh', 'adhesive capsulitis treatment', 'rotator cuff doctor Dhaka'],
    detailedOverview: 'Frozen shoulder (Adhesive Capsulitis) restricts shoulder capsule movement, making simple daily tasks like combing hair, dressing, or sleeping on the affected side extremely painful—especially in patients with diabetes or thyroid conditions. Early ultrasound-guided intra-articular hydrodilatation combined with structured stretching prevents long-term stiffness.',
    bnOverview: 'ফ্রোজেন শোল্ডারের কারণে কাঁধ শক্ত হয়ে যাওয়া, হাত উপরে তুলতে বা পেছনে নিতে না পারা এবং রাতে কাত হয়ে ঘুমাতে তীব্র ব্যথা হলে আল্ট্রাসাউন্ড-গাইডেড থেরাপি ও বিশেষ ফিজিওথেরাপির মাধ্যমে কাঁধের স্বাভাবিক নড়াচড়া ফিরিয়ে আনা হয়।',
    symptoms: [
      'হাত উপরে তোলা বা পিঠের পেছনে নেওয়া অসম্ভব হয়ে পড়া (Restricted overhead & internal rotation)',
      'রাতে কাঁধের ওপর ভর দিয়ে শুতে গেলে তীব্র ব্যথা (Severe night pain)',
      'জামা পরা বা চুল আঁচড়াতে অসুবিধা হওয়া'
    ],
    treatmentApproach: [
      'Ultrasound-guided suprascapular nerve block & capsule hydrodilatation',
      'Blood sugar optimization & targeted shoulder pendulum physiotherapy',
      'Keyhole arthroscopic capsular release for refractory stiffness'
    ],
    recoveryTimeline: 'Night pain improves rapidly within 1–2 weeks after guided capsule therapy, with full range of motion restored in 4–8 weeks.',
    faqs: [
      {
        question: 'Why is frozen shoulder common in diabetic patients?',
        answer: 'Elevated blood sugar causes collagen tightening in the shoulder joint capsule. Controlling diabetes alongside guided shoulder mobility therapy accelerates healing.'
      }
    ]
  },
  {
    id: 'trt-fracture',
    bnTitle: 'হাড় ও জয়েন্ট ভাঙ্গা',
    enTitle: 'Bone & Joint Fracture Management (Trauma)',
    shortMenuLabel: 'Bone & Joint Fractures',
    department: 'trauma',
    departmentLabel: 'Trauma & Fractures',
    consultationType: 'trauma_fracture',
    image: CLINICAL_IMAGES.trauma,
    miniImage: MINI_CLINICAL_IMAGES.trauma,
    imageAlt: 'AO Trauma titanium locking plate internal fixation for bone and joint fractures in Bangladesh',
    accentGradient: 'from-rose-600 to-red-600',
    borderAccent: 'border-rose-200 hover:border-rose-400',
    badgeTextColor: 'text-rose-700',
    summary: 'AO Trauma-certified biological internal fixation (MIPO, IM nailing, pelvic reconstruction) for simple and complex multi-fragment fractures.',
    highlights: ['AO Trauma Switzerland standard', 'Minimally invasive plating', 'Non-union & mal-union repair'],
    seoTitle: 'Orthopedic Trauma & Bone Fracture Surgeon in Dhaka | AO Trauma Specialist',
    seoDescription: 'Emergency & complex bone fracture surgery, MIPO plating, interlocking nailing, and non-union reconstruction in Dhaka by Former NITOR Consultant Dr. Faisal Amin Ahmed.',
    seoKeywords: ['best trauma surgeon Dhaka', 'bone fracture doctor Bangladesh', 'NITOR orthopedic doctor', 'pelvic acetabular fracture surgery Dhaka', 'non union bone fracture specialist'],
    detailedOverview: 'As Head of Orthopedics at Border Guard Hospital and Former Consultant at NITOR (পঙ্গু হাসপাতাল), with AO Trauma training in Switzerland and India, Dr. Faisal Amin Ahmed specializes in high-energy trauma, peri-articular joint fractures, pelvic-acetabular trauma, and complex unhealed (non-union) or deformed (mal-union) fractures using biological minimally invasive fixation.',
    bnOverview: 'সড়ক দুর্ঘটনা বা পড়ে গিয়ে শরীরের যেকোনো হাড় বা জয়েন্ট ভেঙে গেলে সুইস AO ট্রমা গাইডলাইন অনুযায়ী মিনিমালি ইনভেসিভ প্লেটিং (MIPO), ইন্টারলকিং নেইলিং এবং জোড়া না লাগা (Non-union) ও বাঁকা হয়ে যাওয়া হাড়ের সফল পুনর্গঠন সার্জারি করা হয়।',
    symptoms: [
      'আঘাতের পর হাত-পা বা জয়েন্টে তীব্র ব্যথা, ফোলা ও নাড়াতে অক্ষমতা',
      'হাড় বাঁকা হয়ে যাওয়া বা ওজন নিতে না পারা',
      'আগের অপারেশন বা প্লাস্টারের পরও হাড় জোড়া না লাগা (Non-union / Delayed union)'
    ],
    treatmentApproach: [
      'Minimally Invasive Plate Osteosynthesis (MIPO) preserving bone blood supply',
      'Closed reamed Intramedullary Interlocking Nailing (IMN) for femur & tibia',
      'Pelvic ring & acetabular fracture anatomical reconstruction',
      'Bone grafting, Masquelet technique & Ilizarov ring fixation for infected non-unions'
    ],
    recoveryTimeline: 'Modern rigid locking fixation eliminates prolonged bed rest—joint mobilization starts within 48 hours and guided weight-bearing follows X-ray union milestones.',
    faqs: [
      {
        question: 'Can crooked or unhealed fractures from months ago still be fixed?',
        answer: 'Yes. Through corrective osteotomy, bone grafting, and stable internal or Ilizarov fixation, non-union and mal-union fractures can be restored to proper alignment.'
      }
    ]
  },
  {
    id: 'trt-neck-pain',
    bnTitle: 'ঘাড় ব্যথা',
    enTitle: 'Neck Pain & Cervical Spondylosis',
    shortMenuLabel: 'Neck Pain (ঘাড় ব্যথা)',
    department: 'spine',
    departmentLabel: 'Cervical Spine Care',
    consultationType: 'spine_consultation',
    image: CLINICAL_IMAGES.spine,
    miniImage: MINI_CLINICAL_IMAGES.spine,
    imageAlt: 'Cervical spine care for chronic neck pain and cervical spondylosis',
    accentGradient: 'from-cyan-600 to-blue-600',
    borderAccent: 'border-cyan-200 hover:border-cyan-400',
    badgeTextColor: 'text-cyan-700',
    summary: 'Comprehensive care for cervical radiculopathy, stiff neck, and arm tingling caused by disc compression or degenerative cervical spondylosis.',
    highlights: ['Cervical MRI evaluation', 'Nerve root pain relief', 'Posture & disc preservation'],
    seoTitle: 'Neck Pain & Cervical Spondylosis Doctor in Dhaka | Spine Specialist',
    seoDescription: 'Specialized treatment for chronic neck pain, cervical spondylosis, and arm tingling in Dhaka by Swiss Spine Diploma surgeon Dr. Faisal Amin Ahmed.',
    seoKeywords: ['neck pain doctor Dhaka', 'cervical spondylosis treatment Bangladesh', 'cervical disc bulge specialist', 'hand numbness neck pain doctor'],
    detailedOverview: 'Prolonged screen work, driving, and age-related disc wear frequently trigger cervical spondylosis and cervical nerve pinching—causing pain radiating from the neck into the shoulders, arms, and fingers. Early ergonomic rehab, targeted cervical blocks, or microscopic disc replacement protects spinal cord function.',
    bnOverview: 'সারভাইকাল স্পন্ডিলোসিস বা ঘাড়ের ডিস্ক চাপের কারণে ঘাড়ে ব্যথা, মাথা ঘোরা কিংবা ঘাড় থেকে হাত ও আঙুল পর্যন্ত ঝিনঝিন ও অবশ ভাব দূর করতে সঠিক এমআরআই মূল্যায়ন ও আধুনিক চিকিৎসা দেওয়া হয়।',
    symptoms: [
      'ঘাড় থেকে কাঁধ ও হাতের আঙুল পর্যন্ত ব্যথা বা ঝিনঝিন করা',
      'ঘাড় ঘুরাতে কষ্ট হওয়া ও মাংসপেশি শক্ত হয়ে থাকা',
      'হাতের গ্রিপ দুর্বল হয়ে যাওয়া বা জিনিস পড়ে যাওয়া (Cervical myelopathy sign)'
    ],
    treatmentApproach: [
      'Cervical MRI & dynamic flexion/extension X-ray correlation',
      'Deep cervical posture stabilization & neuropathic pain control',
      'Microsurgical ACDF or Cervical Artificial Disc Replacement for severe nerve compression'
    ],
    recoveryTimeline: 'Most postural and spondylotic neck pain settles within 2–3 weeks of structured therapy; microsurgical patients mobilize the same evening.',
    faqs: [
      {
        question: 'When is neck pain an emergency sign?',
        answer: 'If neck pain comes with hand clumsiness, difficulty buttoning shirts, or unsteady walking, urgent cervical spine evaluation is required.'
      }
    ]
  },
  {
    id: 'trt-back-pain',
    bnTitle: 'কোমর ব্যথা',
    enTitle: 'Lower Back & Waist Pain (Lumbar Care)',
    shortMenuLabel: 'Back Pain (কোমর ব্যথা)',
    department: 'spine',
    departmentLabel: 'Lumbar Spine Care',
    consultationType: 'spine_consultation',
    image: CLINICAL_IMAGES.spine,
    miniImage: MINI_CLINICAL_IMAGES.spine,
    imageAlt: 'Lumbar spine specialist evaluation for lower back and waist pain',
    accentGradient: 'from-blue-600 to-indigo-600',
    borderAccent: 'border-blue-200 hover:border-blue-400',
    badgeTextColor: 'text-blue-700',
    summary: 'Evidence-based management of mechanical back pain, lumbar muscle strain, facet arthropathy, and sciatic radiation down the legs.',
    highlights: ['Targeted spine blocks', 'Core rehabilitation plan', 'Sciatica & disc care'],
    seoTitle: 'Lower Back Pain & Sciatica Specialist in Dhaka | Lumbar Spine Care',
    seoDescription: 'Expert diagnosis and treatment for chronic lower back pain, waist stiffness, and sciatica in Dhaka by Assistant Professor Dr. Faisal Amin Ahmed.',
    seoKeywords: ['lower back pain doctor Dhaka', 'komor betha specialist Bangladesh', 'sciatica pain treatment Dhaka', 'lumbar disc care'],
    detailedOverview: 'Lower back pain (কোমর ব্যথা) is one of the most disabling conditions affecting working adults and seniors. Differentiating muscular strain, facet joint arthritis, sacroiliac inflammation, and disc herniation (PLID) allows targeted treatment without unnecessary surgery.',
    bnOverview: 'দীর্ঘদিনের কোমর ব্যথা, সামনে ঝুঁকতে বা দাঁড়িয়ে থাকতে কষ্ট হওয়া এবং কোমর থেকে পায়ে ব্যথা নামা (সায়াটিকা) সমস্যার মূল কারণ শনাক্ত করে ওষুধ, ফিজিওথেরাপি, পেইন ব্লক বা প্রয়োজনে মাইক্রোসার্জারির মাধ্যমে সুস্থতা নিশ্চিত করা হয়।',
    symptoms: [
      'একটানা বসে বা দাঁড়িয়ে থাকলে কোমরে তীব্র ব্যথা',
      'হাঁচি-কাশি দিলে বা সামনে ঝুঁকলে ব্যথা বেড়ে যাওয়া',
      'সকালবেলা কোমর শক্ত হয়ে যাওয়া ও নিতম্ব বা পায়ে ব্যথা ছড়ানো'
    ],
    treatmentApproach: [
      'Precise anatomical pain mapping (Disc vs Facet vs SI Joint)',
      'Fluoroscopy-guided selective nerve root or facet injections',
      'Core spine stabilization protocol & ergonomic lifestyle counseling'
    ],
    recoveryTimeline: 'Targeted lumbar protocols restore comfortable sitting and walking within 10–21 days for most non-surgical cases.',
    faqs: [
      {
        question: 'Should I take complete bed rest for back pain?',
        answer: 'Prolonged bed rest weakens spinal muscles. Short rest of 1–2 days followed by guided gentle mobility yields far faster recovery.'
      }
    ]
  },
  {
    id: 'trt-knee-ligament',
    bnTitle: 'হাঁটুর লিগামেন্ট ইনজুরি',
    enTitle: 'Knee Ligament & Meniscus Injury',
    shortMenuLabel: 'Knee Ligament Injury',
    department: 'arthroscopy',
    departmentLabel: 'Knee Arthroscopy',
    consultationType: 'second_opinion',
    image: CLINICAL_IMAGES.arthroscopy,
    miniImage: MINI_CLINICAL_IMAGES.arthroscopy,
    imageAlt: 'Arthroscopic diagnosis and repair of knee ligament and meniscus tears',
    accentGradient: 'from-violet-600 to-purple-600',
    borderAccent: 'border-violet-200 hover:border-violet-400',
    badgeTextColor: 'text-violet-700',
    summary: 'Early diagnosis and anatomical repair of knee instability, locking, and meniscal tears to prevent premature joint wear.',
    highlights: ['Meniscus preservation', 'Knee instability testing', 'Keyhole ligament fixation'],
    seoTitle: 'Knee Ligament & Meniscus Injury Specialist Dhaka | Sports Orthopedic Doctor',
    seoDescription: 'Specialized treatment for knee ligament tears, meniscus injury, and knee locking in Dhaka using modern arthroscopy.',
    seoKeywords: ['knee ligament injury doctor Dhaka', 'meniscus tear treatment Bangladesh', 'knee locking arthroscopy Dhaka'],
    detailedOverview: 'Untreated knee ligament or meniscal tears accelerate cartilage erosion and lead to early osteoarthritis. Early specialist clinical testing and MRI assessment allow us to preserve natural knee menisci and restore full knee stability.',
    bnOverview: 'হাঁটু মচকে যাওয়া, লিগামেন্ট বা মেনিস্কাস ছিঁড়ে যাওয়ার ফলে হাঁটু লক হয়ে যাওয়া বা হাঁটার সময় পা সরে যাওয়ার অনুভূতি হলে দ্রুত আর্থোস্কপিক মূল্যায়ন ও আধুনিক চিকিৎসায় হাঁটুর স্থায়িত্ব ফিরিয়ে আনা হয়।',
    symptoms: [
      'হাঁটু ভাঁজ করার সময় খট করে শব্দ হওয়া বা আটকে যাওয়া',
      'সিঁড়ি নামতে বা দ্রুত ঘুরতে গেলে হাঁটু সরে যাওয়া',
      'জয়েন্ট লাইনের পাশে ব্যথা ও হাঁটুর মাংসপেশি শুকিয়ে যাওয়া'
    ],
    treatmentApproach: [
      'Specialized knee stability examination & MRI meniscal grading',
      'Structured brace & proprioceptive rehab for partial sprains',
      'Keyhole meniscal suturing & anatomic ligament reconstruction for complete tears'
    ],
    recoveryTimeline: 'Partial sprains heal in 3–6 weeks with bracing; arthroscopic meniscal repairs walk immediately with guided knee range milestones.',
    faqs: [
      {
        question: 'Can a torn meniscus heal without removing it?',
        answer: 'Yes. Whenever possible, we preserve and stitch the torn meniscus arthroscopically rather than removing it, protecting future knee health.'
      }
    ]
  },
  {
    id: 'trt-heel-pain',
    bnTitle: 'গোড়ালি ব্যথা',
    enTitle: 'Heel & Ankle Pain (Plantar Fasciitis & Calcaneal Spur)',
    shortMenuLabel: 'Heel Pain (গোড়ালি ব্যথা)',
    department: 'pain',
    departmentLabel: 'Foot & Ankle Care',
    consultationType: 'telemedicine',
    image: CLINICAL_IMAGES.painPhysio,
    miniImage: MINI_CLINICAL_IMAGES.pain,
    imageAlt: 'Orthopedic foot, ankle, and heel pain treatment for plantar fasciitis and calcaneal spur',
    accentGradient: 'from-emerald-600 to-teal-600',
    borderAccent: 'border-emerald-200 hover:border-emerald-400',
    badgeTextColor: 'text-emerald-700',
    summary: 'Relief for morning heel pain, Achilles tendinopathy, ankle sprains, and calcaneal spurs through custom orthotics and targeted therapy.',
    highlights: ['Plantar fasciitis relief', 'Ankle ligament rehab', 'Footwear & orthotic guidance'],
    seoTitle: 'Heel Pain & Plantar Fasciitis Treatment in Dhaka | Foot & Ankle Orthopedic',
    seoDescription: 'Effective medical and interventional care for morning heel pain, calcaneal spur, and Achilles tendon pain in Dhaka.',
    seoKeywords: ['heel pain doctor Dhaka', 'plantar fasciitis treatment Bangladesh', 'calcaneal spur specialist Dhaka', 'ankle pain orthopedic'],
    detailedOverview: 'Sharp pain under the heel with the very first steps in the morning is classically caused by Plantar Fasciitis or Achilles tendinopathy. Combined stretching protocols, silicone heel cushioning, uric acid screening, and targeted ultrasound-guided relief resolve stubborn heel pain safely.',
    bnOverview: 'সকালে ঘুম থেকে উঠে প্রথম পা ফেলার সময় গোড়ালিতে তীব্র খোচা লাগার মতো ব্যথা (Plantar Fasciitis / Calcaneal Spur) বা গোড়ালির পেছনের রগে ব্যথা দূর করতে আধুনিক ফুট-অর্থোটিক্স ও কার্যকরী চিকিৎসা দেওয়া হয়।',
    symptoms: [
      'সকালে বিছানা থেকে নেমে প্রথম পা ফেলতেই গোড়ালিতে তীব্র ব্যথা',
      'দীর্ঘক্ষণ দাঁড়িয়ে থাকলে বা হাঁটলে পায়ের তলায় জ্বালাপোড়া',
      'গোড়ালির পেছনের টেন্ডন ফুলে যাওয়া ও ব্যথা'
    ],
    treatmentApproach: [
      'Digital foot X-ray & inflammatory/uric acid assessment',
      'Plantar fascia stretching protocol & custom silicone medial arch insoles',
      'Targeted ultrasound-guided local relief or PRP for chronic cases'
    ],
    recoveryTimeline: 'Consistent footwear support and plantar stretching provide marked morning pain relief within 2–4 weeks.',
    faqs: [
      {
        question: 'Does a calcaneal bone spur require surgery?',
        answer: 'Rarely. Over 95% of heel pain patients recover completely with targeted stretching, proper arch support, and localized anti-inflammatory care.'
      }
    ]
  },
  {
    id: 'trt-spine-pain',
    bnTitle: 'মেরুদণ্ড ব্যথা',
    enTitle: 'Spinal Column Pain & Sciatica',
    shortMenuLabel: 'Spine Pain (মেরুদণ্ড ব্যথা)',
    department: 'spine',
    departmentLabel: 'Spine Intervention',
    consultationType: 'spine_consultation',
    image: CLINICAL_IMAGES.spine,
    miniImage: MINI_CLINICAL_IMAGES.spine,
    imageAlt: 'Comprehensive spine pain and spinal stenosis evaluation',
    accentGradient: 'from-sky-700 to-teal-600',
    borderAccent: 'border-sky-200 hover:border-sky-400',
    badgeTextColor: 'text-sky-700',
    summary: 'Integrated spinal pain evaluation combining interventional spine blocks and Swiss minimally invasive surgical decompression when needed.',
    highlights: ['Spinal stenosis care', 'Interventional spine blocks', 'Swiss Spine surgical standard'],
    seoTitle: 'Spine Pain Specialist in Dhaka | Spinal Stenosis & Sciatica Doctor Bangladesh',
    seoDescription: 'Comprehensive evaluation and Swiss-standard treatment for chronic spinal column pain, spinal canal stenosis, and sciatica in Dhaka.',
    seoKeywords: ['spine specialist Dhaka', 'spinal stenosis treatment Bangladesh', 'merudondo betha doctor Dhaka'],
    detailedOverview: 'Persistent mid-back or lower spinal column pain can arise from lumbar canal stenosis, vertebral osteoporosis, facet arthropathy, or disc degeneration. With specialized training in both Spine Surgery (Switzerland) and Pain Management & Spine Intervention (India), Dr. Faisal offers complete conservative, interventional, and surgical spine solutions under one roof.',
    bnOverview: 'মেরুদণ্ডের যেকোনো অংশের দীর্ঘস্থায়ী ব্যথা, স্পাইনাল ক্যানাল সরু হয়ে যাওয়া (Spinal Stenosis) বা বয়সজনিত হাড় ক্ষয়ের কারণে হাঁটাচলায় কষ্ট হলে সুইস স্পাইন সার্জারি ও ইন্টারভেনশনাল পেইন ম্যানেজমেন্টের সমন্বয়ে পূর্ণাঙ্গ চিকিৎসা দেওয়া হয়।',
    symptoms: [
      'মেরুদণ্ড বরাবর ব্যথা ও সামান্য হাঁটলেই পা অবশ হয়ে আসা',
      'সোজা হয়ে দাঁড়াতে না পারা বা সামনের দিকে ঝুঁকে হাঁটতে আরাম লাগা',
      'পিঠের মাঝখানে বা কোমরে দীর্ঘস্থায়ী ব্যথা'
    ],
    treatmentApproach: [
      'High-resolution MRI spinal canal diameter evaluation',
      'Transforaminal epidural steroid & radiofrequency facet ablation (RFA)',
      'Microsurgical laminotomy/decompression preserving spinal stability'
    ],
    recoveryTimeline: 'Interventional spine blocks provide rapid relief within days; minimally invasive decompression patients walk comfortably the next morning.',
    faqs: [
      {
        question: 'What is Radiofrequency Ablation (RFA) for spine pain?',
        answer: 'RFA is a non-surgical daycare needle procedure that gently calms pain-transmitting facet joint nerves, giving 12–24 months of relief.'
      }
    ]
  },
  {
    id: 'trt-sports-injury',
    bnTitle: 'স্পোর্টস ইনজুরি',
    enTitle: 'Sports Injury & Athletic Trauma Care',
    shortMenuLabel: 'Sports Injury Care',
    department: 'arthroscopy',
    departmentLabel: 'Sports Medicine',
    consultationType: 'second_opinion',
    image: CLINICAL_IMAGES.arthroscopy,
    miniImage: MINI_CLINICAL_IMAGES.arthroscopy,
    imageAlt: 'Sports injury orthopedic care and arthroscopic athletic recovery',
    accentGradient: 'from-indigo-600 to-sky-600',
    borderAccent: 'border-indigo-200 hover:border-indigo-400',
    badgeTextColor: 'text-indigo-700',
    summary: 'Fast-track orthopedic evaluation, shoulder dislocation stabilization, and athletic return-to-play protocols for athletes and active adults.',
    highlights: ['Shoulder instability & cuff', 'ACL / Meniscal recovery', 'Structured return-to-sport'],
    seoTitle: 'Sports Injury Specialist in Dhaka | Athletic Orthopedic Surgeon Bangladesh',
    seoDescription: 'Advanced sports injury treatment for shoulder dislocation, rotator cuff tear, ankle sprain & ACL knee injury in Dhaka.',
    seoKeywords: ['sports injury doctor Dhaka', 'shoulder dislocation specialist Bangladesh', 'rotator cuff repair Dhaka', 'sports medicine Bangladesh'],
    detailedOverview: 'Athletes and gym enthusiasts suffer distinct ligament, tendon, and cartilage injuries including recurrent shoulder dislocations (Bankart lesion), rotator cuff tears, tennis elbow, and ankle ligament sprains. Using Advanced Arthroscopy & Sports Medicine protocols, we guide athletes safely back to peak performance.',
    bnOverview: 'খেলাধুলা বা ব্যায়ামের সময় কাঁধ সরে যাওয়া, রোটেটর কাফ ছিঁড়ে যাওয়া, হাঁটু ও গোড়ালির লিগামেন্ট ইনজুরি এবং মাসল টিয়ারের আধুনিক আর্থোস্কপিক চিকিৎসা ও দ্রুত মাঠে ফেরার রিহ্যাব প্ল্যান দেওয়া হয়।',
    symptoms: [
      'বারবার কাঁধ জয়েন্ট থেকে সরে যাওয়া (Recurrent shoulder dislocation)',
      'খেলাধুলা বা জিমের পর কনুই, কাঁধ বা হাঁটুতে তীব্র ব্যথা',
      'হঠাৎ পা মচকে গিয়ে গোড়ালি ফুলে যাওয়া'
    ],
    treatmentApproach: [
      'Dynamic musculoskeletal assessment & sports MRI interpretation',
      'Arthroscopic Bankart shoulder stabilization & rotator cuff repair',
      'Phase-wise neuromuscular return-to-sport rehabilitation'
    ],
    recoveryTimeline: 'Non-surgical sports sprains return to training in 3–6 weeks; arthroscopic shoulder/knee repairs follow milestone-based athletic rehab.',
    faqs: [
      {
        question: 'Can recurrent shoulder dislocations be cured permanently?',
        answer: 'Yes. Arthroscopic Bankart repair re-anchors the torn labrum and tightens the capsule, preventing future dislocations.'
      }
    ]
  },
  {
    id: 'trt-hip-knee-replacement',
    bnTitle: 'হিপ এন্ড নী জয়েন্ট রিপ্লেসমেন্ট সার্জারী',
    enTitle: 'Hip & Knee Joint Replacement Surgery (Arthroplasty)',
    shortMenuLabel: 'Hip & Knee Replacement',
    department: 'joint',
    departmentLabel: 'Joint Arthroplasty',
    consultationType: 'joint_replacement',
    image: CLINICAL_IMAGES.joint,
    miniImage: MINI_CLINICAL_IMAGES.joint,
    imageAlt: 'Total hip and total knee replacement arthroplasty implants in Dhaka',
    accentGradient: 'from-teal-600 to-cyan-700',
    borderAccent: 'border-teal-200 hover:border-teal-400',
    badgeTextColor: 'text-teal-700',
    summary: 'Muscle-sparing total knee and total hip replacement using high-longevity ceramic and titanium implants for pain-free walking.',
    highlights: ['IBMP Arthroplasty Fellowship', 'Total Knee & Hip Replacement', 'Next-day mobilization'],
    seoTitle: 'Best Knee & Hip Replacement Surgeon in Dhaka | Arthroplasty Bangladesh',
    seoDescription: 'Muscle-sparing Total Knee Replacement (TKA) & Total Hip Replacement (THA) in Dhaka by IBMP Arthroplasty Fellow Dr. Faisal Amin Ahmed.',
    seoKeywords: ['knee replacement surgery Dhaka', 'hip replacement specialist Bangladesh', 'best arthroplasty surgeon Dhaka', 'AVN hip treatment Bangladesh'],
    detailedOverview: 'When end-stage knee arthritis, severe bow-leg deformity, hip avascular necrosis (AVN), or femoral neck fracture makes walking painful or wheelchair-dependent, Total Knee Replacement (TKA) and Total Hip Replacement (THA) permanently restore pain-free movement. Fellowed in Arthroscopy & Arthroplasty (IBMP, India), Dr. Faisal uses muscle-sparing approaches and international FDA/CE-approved ceramic & titanium implants.',
    bnOverview: 'তীব্র আর্থ্রাইটিস বা হাঁটু ক্ষয় হয়ে যাওয়া, কোমরের জয়েন্ট (Hip AVN) নষ্ট হওয়া কিংবা বয়স্কদের হিপ ফ্র্যাকচারের কারণে হাঁটাচলা বন্ধ হয়ে গেলে অত্যাধুনিক মাসল-স্পেয়ারিং টেকনিক ও দীর্ঘস্থায়ী ইমপ্লান্ট দিয়ে হিপ ও নী রিপ্লেসমেন্ট সার্জারী করা হয়।',
    symptoms: [
      'ওষুধ ও ফিজিওথেরাপিতেও হাঁটু বা কোমরের তীব্র ব্যথা না কমা',
      'হাঁটু বাঁকা হয়ে যাওয়া ও সোজা করে দাঁড়াতে না পারা',
      'দৈনন্দিন হাঁটাচলা বা বাথরুম ব্যবহারে অন্যের সাহায্য লাগা'
    ],
    treatmentApproach: [
      'Full-length scanogram alignment planning & cardiac/medical pre-op clearance',
      'Subvastus quadriceps-sparing Total Knee Arthroplasty (TKA)',
      'Ceramic-on-polyethylene Total Hip Arthroplasty (THA) for AVN & fractures',
      'Rapid-recovery Day-1 standing & walking protocol'
    ],
    recoveryTimeline: 'Patients stand and take assisted steps within 24 hours of joint replacement, transition off walker support by 3–4 weeks, and enjoy active independent living.',
    faqs: [
      {
        question: 'How long do modern knee and hip replacement implants last?',
        answer: 'With precision alignment and contemporary ceramic/cross-linked polyethylene bearings, modern implants typically last 20–25+ years.'
      }
    ]
  },
  {
    id: 'trt-general-ortho-trauma',
    bnTitle: 'যাবতীয় অর্থোপেডিক ও ট্রমা সার্জারী চিকিৎসা সেবা',
    enTitle: 'Comprehensive Orthopedic & Trauma Surgical Care',
    shortMenuLabel: 'All Orthopedic & Trauma Care',
    department: 'trauma',
    departmentLabel: 'General Ortho & Trauma',
    consultationType: 'trauma_fracture',
    image: CLINICAL_IMAGES.trauma,
    miniImage: MINI_CLINICAL_IMAGES.trauma,
    imageAlt: 'Complete orthopedic trauma and musculoskeletal surgical treatment in Dhaka',
    accentGradient: 'from-fuchsia-600 to-rose-600',
    borderAccent: 'border-rose-200 hover:border-rose-400',
    badgeTextColor: 'text-rose-700',
    summary: 'Complete diagnostic, emergency trauma, pediatric fracture, deformity correction, and post-operative rehabilitation under one senior specialist.',
    highlights: ['24/7 Emergency trauma guidance', 'Adult & pediatric orthopedics', 'Post-op recovery protocols'],
    seoTitle: 'Best Orthopedic Surgeon in Dhaka | Complete Bone, Spine & Trauma Care',
    seoDescription: 'Comprehensive orthopedic consultation, pediatric fractures, bone infections, deformity correction & trauma surgery in Dhaka by Dr. Faisal Amin Ahmed (BMDC Reg: A-48557).',
    seoKeywords: ['best orthopedic doctor Dhaka', 'orthopedic consultant Kolabagan North Badda', 'pediatric fracture doctor Dhaka', 'bone specialist Bangladesh'],
    detailedOverview: 'From pediatric fractures, carpal tunnel nerve release, ganglion cysts, and trigger finger to complex polytrauma, limb deformity correction, and bone infections, Assistant Professor Dr. Faisal Amin Ahmed provides full-spectrum orthopedic surgical & conservative care across Kolabagan and North Badda, Dhaka.',
    bnOverview: 'শিশু ও বয়স্কদের যেকোনো হাড়-জোড়া, মাংসপেশি, স্নায়ু (Carpal Tunnel), হাত-পায়ের বাঁকাভাব এবং দুর্ঘটনা পরবর্তী জটিল অর্থোপেডিক ও ট্রমা সার্জারীর পরিপূর্ণ বিশ্বমানের চিকিৎসা সেবা প্রদান করা হয়।',
    symptoms: [
      'হাত-পা ঝিনঝিন করা বা আঙুল আটকে যাওয়া (Carpal Tunnel / Trigger Finger)',
      'শিশুদের হাড় ভেঙে যাওয়া বা জন্মগত হাত-পায়ের ত্রুটি',
      'পুরনো আঘাতজনিত হাড় ও জয়েন্টের জটিলতা'
    ],
    treatmentApproach: [
      'Comprehensive orthopedic physical & radiologic assessment',
      'Daycare minor surgical procedures (nerve release, tendon repair)',
      'Complex adult & pediatric trauma stabilization'
    ],
    recoveryTimeline: 'Personalized recovery and physiotherapy milestones are provided for every patient based on procedure type and healing pace.',
    faqs: [
      {
        question: 'Where can I consult Dr. Faisal Amin Ahmed in Dhaka?',
        answer: 'Consultations are available at Long Life Hospital Limited (Kolabagan), Popular Diagnostic Centre Ltd. (North Badda), and Popular Hospital & Diagnostic Centre (DC Branch).'
      }
    ]
  }
];
