export const BRAND = {
  name: 'APEX',
  fullName: 'APEX Athletic',
  tagline: 'Engineered for Strength. Built for Longevity.',
  address: '458 Performance Blvd, Midtown District, New York, NY 10018',
  shortAddress: '458 Performance Blvd, New York',
  phone: '+1 (212) 555-0194',
  email: 'hello@apexathletic.com',
  hoursWeekday: 'Mon – Fri: 05:00 – 23:00',
  hoursWeekend: 'Sat – Sun: 06:00 – 21:00',
  hoursShort: 'Mon–Fri 5AM–11PM • Sat–Sun 6AM–9PM',
  founded: '2018',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'programs', label: 'Programs', href: '/programs' },
  { id: 'trainers', label: 'Trainers', href: '/trainers' },
  { id: 'membership', label: 'Membership', href: '/membership' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength Training',
    category: 'Strength',
    duration: '60 MIN',
    intensity: 'High',
    level: 'All Levels',
    description:
      'Structured barbell progression covering squats, deadlifts, presses, and Olympic derivatives using calibrated competition plates and velocity tracking.',
    highlights: ['Periodized 12-week blocks', 'Velocity-based load guidance', 'Small-group platform coaching'],
    image: '/images/program_strength.jpg',
    calories: '480–650 kcal',
  },
  {
    id: 'personal',
    title: 'Personal Training',
    category: 'Coaching',
    duration: '60 MIN',
    intensity: 'Custom',
    level: 'Tailored',
    description:
      'One-on-one coaching designed around your biomechanics, schedule, and performance targets—complete with movement screening and weekly check-ins.',
    highlights: ['Full kinetic assessment', 'Custom training & macro plan', 'Direct coach messaging'],
    image: '/images/about_training.jpg',
    calories: 'Varies by goal',
  },
  {
    id: 'cardio',
    title: 'Cardio Conditioning',
    category: 'Conditioning',
    duration: '45 MIN',
    intensity: 'High',
    level: 'Intermediate',
    description:
      'Zone 2 aerobic capacity builders and anaerobic interval circuits featuring SkiErgs, Assault bikes, curved treadmills, and sled sprints.',
    highlights: ['Heart-rate zone tracking', 'Hybrid endurance blocks', 'VO2 max benchmark tests'],
    image: '/images/program_cardio.jpg',
    calories: '550–800 kcal',
  },
  {
    id: 'bodybuilding',
    title: 'Bodybuilding & Hypertrophy',
    category: 'Strength',
    duration: '60 MIN',
    intensity: 'Moderate–High',
    level: 'All Levels',
    description:
      'Precision muscle-building blocks utilizing bio-mechanically optimized machines, cable stations, and progressive overload tracking.',
    highlights: ['Upper/lower & PPL splits', 'Volume & tempo logging', 'Posing & symmetry clinics'],
    image: '/images/facility_floor.jpg',
    calories: '400–580 kcal',
  },
  {
    id: 'functional',
    title: 'Functional Fitness',
    category: 'Conditioning',
    duration: '50 MIN',
    intensity: 'High',
    level: 'All Levels',
    description:
      'Real-world athleticism blending kettlebell complexes, carries, rotational core strength, and multi-planar mobility on our 40-meter turf track.',
    highlights: ['Turf sled & farmer carries', 'Joint durability protocols', 'Athletic power development'],
    image: '/images/story_athlete_1.jpg',
    calories: '520–720 kcal',
  },
  {
    id: 'group',
    title: 'Group Workouts',
    category: 'Group',
    duration: '50 MIN',
    intensity: 'Energized',
    level: 'Beginner Friendly',
    description:
      'High-energy studio sessions led by dual coaches with capped 16-athlete rosters so you get electric team energy without losing individual form cues.',
    highlights: ['Capped 16-person roster', 'Curated performance playlists', 'Live leaderboard optional'],
    image: '/images/program_group.jpg',
    calories: '500–750 kcal',
  },
];

export const CLASS_SCHEDULE = [
  { time: '06:00', name: 'Strength Foundations', coach: 'Marcus Vance', zone: 'Olympic Hall', spots: 4 },
  { time: '07:30', name: 'Metabolic Engine', coach: 'Elena Rostova', zone: 'Turf Track', spots: 2 },
  { time: '09:00', name: 'Hypertrophy Lab', coach: 'Kenji Takahashi', zone: 'Iron Floor', spots: 7 },
  { time: '12:15', name: 'Express Conditioning', coach: 'Elena Rostova', zone: 'Turf Track', spots: 5 },
  { time: '17:30', name: 'Olympic Lifting & Mobility', coach: 'Marcus Vance', zone: 'Olympic Hall', spots: 3 },
  { time: '18:45', name: 'APEX Team Sweat', coach: 'Elena Rostova', zone: 'Studio A', spots: 1 },
  { time: '19:45', name: 'Mobility & Recovery Flow', coach: 'Kenji Takahashi', zone: 'Recovery Lounge', spots: 6 },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'Premium',
    name: 'Premium',
    tagline: 'All-access performance, coaching & recovery.',
    monthlyPrice: 249,
    annualPrice: 199,
    featured: true,
    badge: 'Most Popular',
    features: [
      'Unlimited 24/7 Club & Zone Access',
      '4 Private Personal Training Sessions / mo',
      'Full Contrast Recovery Lounge (Sauna & Cold Plunge)',
      'Custom Nutrition & Macro Programming',
      'Unlimited Group Workouts & Specialty Clinics',
      'Dedicated Locker + Laundry Service',
      'Complimentary Recovery Shakes & Supplements',
    ],
  },
  {
    id: 'Advanced',
    name: 'Advanced',
    tagline: 'For dedicated athletes training 4–6 days a week.',
    monthlyPrice: 129,
    annualPrice: 103,
    featured: false,
    badge: 'Best Value',
    features: [
      'Unlimited Gym Floor & Turf Access',
      'Unlimited Group Fitness Classes',
      '2 InBody Composition Scans / mo',
      'Recovery Lounge (Sauna & Mobility Deck)',
      '1 Monthly Strategy Check-in with a Coach',
      '2 Guest Passes per Month',
    ],
  },
  {
    id: 'Basic',
    name: 'Basic',
    tagline: 'Essential floor access to kick off your routine.',
    monthlyPrice: 69,
    annualPrice: 55,
    featured: false,
    badge: null,
    features: [
      'Full Weight Floor & Cardio Equipment Access',
      'Locker Room & Rainfall Showers',
      '1 Complimentary Onboarding Assessment',
      'APEX Training App & Workout Logger',
      'Off-Peak & Weekend Open Turf',
    ],
  },
  {
    id: 'Family',
    name: 'Family',
    tagline: 'Shared elite membership for up to 4 household members.',
    monthlyPrice: 349,
    annualPrice: 279,
    featured: false,
    badge: 'Up to 4 Members',
    features: [
      'All-Access Floor, Cardio & Turf for up to 4 Adults',
      'Unlimited Group Classes for Every Member',
      '4 Family Recovery Lounge Visits / mo',
      'Quarterly Fitness Assessments for All Members',
      'Priority Class Booking Window',
      'Complimentary Weekend Childcare Lounge',
    ],
  },
];

export const COMPARISON_ROWS = [
  { label: 'Strength Floor & Cardio Zone', basic: true, advanced: true, premium: true, family: true },
  { label: 'Unlimited Group Workouts', basic: false, advanced: true, premium: true, family: true },
  { label: 'Contrast Recovery Lounge', basic: false, advanced: 'Sauna only', premium: 'Full Access', family: '4 Visits / mo' },
  { label: '1-on-1 Personal Training', basic: false, advanced: '1 Check-in', premium: '4 Sessions / mo', family: 'Quarterly' },
  { label: 'Nutrition & Macro Coaching', basic: false, advanced: false, premium: true, family: false },
  { label: 'Dedicated Locker & Laundry', basic: false, advanced: false, premium: true, family: false },
  { label: 'Guest Passes / Month', basic: '0', advanced: '2', premium: '5', family: '4' },
];

export const TRAINERS = [
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Head of Strength & Olympic Lifting',
    experience: '12+ Years',
    certifications: ['CSCS', 'USAW Level 2', 'FMS Certified'],
    specialties: ['Powerlifting', 'Olympic Weightlifting', 'Athletic Strength'],
    bio: 'Former collegiate strength coach who has mentored national-level lifters and everyday athletes alike. Marcus specializes in technical barbell mastery and sustainable progressive overload.',
    image: '/images/trainer_marcus.jpg',
    clients: '380+ Athletes',
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Metabolic Conditioning & HIIT Lead',
    experience: '9+ Years',
    certifications: ['NASM-CPT', 'EXOS Performance', 'Precision Nutrition L2'],
    specialties: ['Fat Loss & Conditioning', 'Hybrid Endurance', 'Group Performance'],
    bio: 'An endurance specialist and competitive hybrid athlete. Elena builds high-output conditioning blocks that boost VO2 max, burn fat, and leave you feeling unstoppable.',
    image: '/images/trainer_elena.jpg',
    clients: '420+ Athletes',
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    role: 'Biomechanics, Mobility & Bodybuilding',
    experience: '10+ Years',
    certifications: ['NSCA-CSCS', 'FRCms Mobility', 'ISSN Sports Nutrition'],
    specialties: ['Hypertrophy', 'Joint Mobility', 'Post-Injury Rebuilding'],
    bio: 'Merging physical therapy principles with precision bodybuilding, Kenji helps members pack on lean muscle while restoring pain-free range of motion across every major joint.',
    image: '/images/trainer_kenji.jpg',
    clients: '310+ Athletes',
  },
];

export const FACILITIES = [
  {
    number: '01',
    title: 'Olympic Strength Hall',
    subtitle: 'Calibrated Iron & Competition Platforms',
    description:
      '14 bespoke squat racks, competition Eleiko barbells, calibrated kilo plates, chalk bowls, and custom shock-absorbing oak platforms engineered for serious lifting.',
    specs: ['14 Power Racks', '18,000 sq ft Floor', 'Dumbbells up to 150 lb'],
    image: '/images/facility_floor.jpg',
  },
  {
    number: '02',
    title: 'Metabolic Turf Track',
    subtitle: 'High-Output Speed & Functional Arena',
    description:
      'A 40-meter shock-cushioned sled lane lined with Concept2 SkiErgs, Rogue Echo bikes, Woodway curved treadmills, kettlebell walls, and battle-rope anchors.',
    specs: ['40m Sled Turf', 'Zone 2 & HIIT Bays', 'Rig & Pull-Up Station'],
    image: '/images/program_cardio.jpg',
  },
  {
    number: '03',
    title: 'Contrast Recovery Lounge',
    subtitle: 'Sauna, Cold Plunge & Normatec Suite',
    description:
      'Accelerate muscle repair between sessions with cedar Finnish saunas (195°F), dual chilled cold-plunge pools (42°F), infrared panels, and percussion therapy stations.',
    specs: ['Finnish Cedar Sauna', '42°F Cold Plunges', 'Compression Boots'],
    image: '/images/facility_recovery.jpg',
  },
];

export const STATS = [
  { value: 6154, suffix: '+', label: 'Active Members', sub: 'Training across all tiers since 2018' },
  { value: 24, suffix: '+', label: 'Certified Coaches', sub: 'CSCS, USAW & Nutrition specialists' },
  { value: 94, suffix: '%', label: 'Member Retention', sub: 'Members staying active past 12 months' },
  { value: 18, suffix: '+', label: 'Weekly Programs', sub: 'From beginner onboarding to peak prep' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'David Morales',
    tag: 'Strength',
    achievement: '+110 lb Total Lift in 6 Months',
    rating: 5,
    quote:
      'I walked into APEX intimidated by the barbell racks. Six months later with Marcus coaching my deadlift and squat mechanics, I feel stronger at 38 than I ever did in college.',
    image: '/images/story_athlete_1.jpg',
    memberSince: 'Member since 2024',
  },
  {
    id: 2,
    name: 'Sophia Chen',
    tag: 'Conditioning',
    achievement: '-18 lbs & First Half-Marathon PR',
    rating: 5,
    quote:
      'The energy in Elena’s conditioning classes paired with the contrast recovery lounge completely transformed my routine. It never feels crowded, and every piece of equipment is spotless.',
    image: '/images/story_athlete_2.jpg',
    memberSince: 'Member since 2023',
  },
  {
    id: 3,
    name: 'Jordan Patel',
    tag: 'Family',
    achievement: 'Consistent 4x/week Family Routine',
    rating: 5,
    quote:
      'The Family tier made fitness something my wife and I actually share. Between the weekend turf sessions, sauna recovery, and welcoming coaching staff, this is the best club in the city.',
    image: '/images/program_group.jpg',
    memberSince: 'Member since 2025',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Calibrated Equipment',
    description: 'Competition-grade barbells, custom racks, and biomechanically tuned machines maintained daily.',
    icon: 'Dumbbell',
  },
  {
    title: 'Science-Backed Coaching',
    description: 'Every trainer holds accredited CSCS, NASM, or USAW credentials with real-world athletic backgrounds.',
    icon: 'Award',
  },
  {
    title: 'Contrast Recovery Included',
    description: 'Train harder and bounce back faster with Finnish saunas, cold plunges, and Normatec compression.',
    icon: 'Flame',
  },
  {
    title: 'Uncrowded Training Floors',
    description: 'We strictly cap peak membership capacity so you never waste time waiting for a rack or bench.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Flexible Club Hours',
    description: 'Open 5:00 AM to 11:00 PM on weekdays, with 24/7 digital keycard access on Premium plans.',
    icon: 'Clock',
  },
  {
    title: 'Nutrition & Accountability',
    description: 'Actionable macro frameworks, InBody scans, and bi-weekly coach check-ins that actually stick.',
    icon: 'Activity',
  },
];

export const GALLERY_ITEMS = [
  { src: '/images/hero_gym.jpg', title: 'Main Strength Floor', category: 'Floor' },
  { src: '/images/facility_floor.jpg', title: 'Olympic Lifting Platforms', category: 'Floor' },
  { src: '/images/facility_recovery.jpg', title: 'Contrast Recovery Suite', category: 'Recovery' },
  { src: '/images/program_cardio.jpg', title: 'Metabolic Turf Track', category: 'Classes' },
  { src: '/images/program_strength.jpg', title: 'Barbell Coaching Zone', category: 'Classes' },
  { src: '/images/program_group.jpg', title: 'APEX Group Sweat Studio', category: 'Classes' },
];

export const FAQS = [
  {
    question: 'Do I get a free trial before committing to a membership?',
    answer:
      'Yes! Every new visitor is eligible for a complimentary 7-Day Performance Pass including full floor access, two group workouts, and a 30-minute movement screening with a coach.',
  },
  {
    question: 'Are there long-term lock-in contracts or cancellation fees?',
    answer:
      'Our monthly plans are completely flexible with zero lock-in contracts—cancel or pause anytime with 14 days notice. Annual billing saves 20% and can be frozen for up to 60 days per year for travel or injury.',
  },
  {
    question: 'Is APEX Athletic suitable for complete beginners?',
    answer:
      'Absolutely. Roughly 40% of our new members start as beginners. Every membership includes a complimentary onboarding session where a coach sets up your form, weights, and personalized starting plan.',
  },
  {
    question: 'How does the Family membership work?',
    answer:
      'The Family plan covers up to 4 adults living in the same household under one simplified bill. Each member receives their own keycard, app login, class booking credits, and recovery lounge passes.',
  },
  {
    question: 'Can I book personal training even if I have a Basic plan?',
    answer:
      'Yes! While Premium members receive 4 sessions every month automatically, Basic, Advanced, and Family members can purchase flexible 4, 8, or 12-session coaching packs at any time.',
  },
  {
    question: 'Is parking available at the club?',
    answer:
      'Members enjoy 2 hours of validated underground parking directly beneath 458 Performance Blvd, plus secure indoor bike racks and electric vehicle charging bays.',
  },
];
