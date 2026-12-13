export const IMG = {
  hero: 'https://images.pexels.com/photos/37898351/pexels-photo-37898351.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroPortrait:
    'https://images.pexels.com/photos/34290769/pexels-photo-34290769.jpeg?auto=compress&cs=tinysrgb&h=900&w=650',
  lab: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  labWide:
    'https://images.pexels.com/photos/8471839/pexels-photo-8471839.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  campus:
    'https://images.pexels.com/photos/14446732/pexels-photo-14446732.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  classroom:
    'https://images.pexels.com/photos/34211747/pexels-photo-34211747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  students:
    'https://images.pexels.com/photos/20270337/pexels-photo-20270337.jpeg?auto=compress&cs=tinysrgb&h=900&w=650',
  exam:
    'https://images.pexels.com/photos/37456293/pexels-photo-37456293.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export type StaffMember = {
  name: string;
  role: string;
  credentials: string;
  years: number;
  photo: string;
  accent: string;
};

export const staff: StaffMember[] = [
  {
    name: 'Dr. (Mrs.) Amaka Obianwu',
    role: 'Principal',
    credentials: 'M.Ed, University of Lagos • Cambridge Certified',
    years: 22,
    photo: 'https://images.pexels.com/photos/8617933/pexels-photo-8617933.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-gold-400/15 text-gold-700',
  },
  {
    name: 'Mr. Tunde Salako',
    role: 'Head, Junior Secondary',
    credentials: 'B.Sc Mathematics, UNN • TRCN Certified',
    years: 16,
    photo: 'https://images.pexels.com/photos/8617935/pexels-photo-8617935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-navy-50 text-navy-700',
  },
  {
    name: 'Mrs. Ngozi Eze-Ike',
    role: 'Head of Sciences',
    credentials: 'B.Sc Chemistry, UNIZIK • M.Sc Science Ed',
    years: 14,
    photo: 'https://images.pexels.com/photos/8423388/pexels-photo-8423388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Mr. Emeka Nwosu',
    role: 'ICT & Robotics Lead',
    credentials: 'B.Tech Computer Science, FUTO',
    years: 11,
    photo: 'https://images.pexels.com/photos/8123826/pexels-photo-8123826.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    name: 'Miss Hauwa Bala',
    role: 'Head, Early Years',
    credentials: 'B.Ed Early Childhood, ABU Zaria • Montessori Dip.',
    years: 12,
    photo: 'https://images.pexels.com/photos/8423062/pexels-photo-8423062.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-rose-50 text-rose-600',
  },
  {
    name: 'Mrs. Funmilayo Adebayo',
    role: 'English Language & Literature',
    credentials: 'B.A English, UI • PGDE',
    years: 18,
    photo: 'https://images.pexels.com/photos/5905489/pexels-photo-5905489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'bg-amber-50 text-amber-700',
  },
];

export type BoardingLine = { label: string; detail: string; amount: number };

export const boardingLines: BoardingLine[] = [
  { label: 'Boarding & Accommodation', detail: 'En-suite dormitory, 24/7 matron care', amount: 450000 },
  { label: 'Meals & Laundry', detail: '3-course chef-prepared meals, weekly laundry', amount: 120000 },
  { label: 'Health & Wellness', detail: 'Sick bay, resident nurse & school clinic', amount: 40000 },
  { label: 'Weekend Programmes', detail: 'Excursions, clubs & character building', amount: 30000 },
];

export const boardingTotal = boardingLines.reduce((s, l) => s + l.amount, 0);

export type CalendarEvent = {
  date: string;
  day: string;
  title: string;
  detail: string;
  highlight?: boolean;
};

export const termCalendar: CalendarEvent[] = [
  { date: '14 Sep', day: 'Mon', title: 'First Term Resumption', detail: 'Boarders return 12 noon • Day students 7:30 am' },
  { date: '01 Oct', day: 'Thu', title: 'Independence Day Celebration', detail: 'Cultural display & inter-house march past' },
  { date: '19 Oct', day: 'Mon', title: 'Mid-Term Break', detail: 'Runs until Sunday 26 October', highlight: true },
  { date: '06 Nov', day: 'Fri', title: 'Open House / PTA Conference', detail: 'Meet form tutors & subject teachers' },
  { date: '27 Nov', day: 'Fri', title: 'Examination Week Begins', detail: 'First Term exams run through 4 December', highlight: true },
  { date: '11 Dec', day: 'Fri', title: 'Prize Giving & Term Ends', detail: 'Carol service • Collection of results' },
  { date: '11 Jan', day: 'Mon', title: 'Second Term Resumption', detail: '2026/27 Second Term begins', highlight: true },
  { date: '15 Jan', day: 'Fri', title: 'Jan 2027 Entrance Assessment', detail: 'For all new admission applicants', highlight: true },
];

export const heroStats = [
  { value: '1,200+', label: 'Students' },
  { value: '98%', label: 'WAEC Credit Pass' },
  { value: '15:1', label: 'Student–Teacher Ratio' },
  { value: '40 acres', label: 'Green Campus' },
];

export type Program = {
  name: string;
  ages: string;
  classes: string;
  detail: string;
  highlights: string[];
  image: string;
};

export const programs: Program[] = [
  {
    name: 'Early Years',
    ages: 'Ages 2 – 5',
    classes: 'Creche • Nursery 1 & 2',
    detail:
      'A Montessori-inspired foundation where curiosity leads. Phonics, numeracy and play-based learning in warm, purpose-built classrooms.',
    highlights: ['Montessori methods', 'Phonics & early numeracy', 'Dedicated matrons'],
    image: 'https://images.pexels.com/photos/8617933/pexels-photo-8617933.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Primary School',
    ages: 'Ages 6 – 11',
    classes: 'Primary 1 – 6',
    detail:
      'Strong Nigerian curriculum enriched with Cambridge primary pathways, from computing and French to music and sport.',
    highlights: ['Cambridge pathways', 'Coding from Primary 4', 'Clubs & music'],
    image: 'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Junior Secondary',
    ages: 'Ages 12 – 14',
    classes: 'JSS 1 – 3',
    detail:
      'BECE-ready academics with hands-on laboratories, business studies and a full co-curricular programme.',
    highlights: ['12 BECE subjects', 'Robotics team', 'Leadership training'],
    image: 'https://images.pexels.com/photos/8471839/pexels-photo-8471839.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Senior Secondary',
    ages: 'Ages 15 – 18',
    classes: 'SS 1 – 3',
    detail:
      'WAEC and IGCSE excellence with dedicated university counselling that has placed graduates in Nigeria, the UK, Canada and the US.',
    highlights: ['WAEC & IGCSE', 'University counselling', 'Career internships'],
    image: 'https://images.pexels.com/photos/37456293/pexels-photo-37456293.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Royal Crest transformed my daughter. She walked in shy in Primary 3 and graduated Head Girl with a Cambridge scholarship. The teachers genuinely know every child.',
    name: 'Mrs. Adaeze Maduka',
    role: 'Parent, Class of 2025',
    initials: 'AM',
  },
  {
    quote:
      'The boarding house is exceptional — matrons who truly care, structure in the evenings, and our son comes home every term more confident and focused.',
    name: 'Alhaji Sani Mohammed',
    role: 'Parent, JSS 3 Boarder',
    initials: 'SM',
  },
  {
    quote:
      'Three of my children have gone through Crest. The results speak for themselves, but it is the character and confidence that convinced us.',
    name: 'Dr. Kunle Adeyemi',
    role: 'Parent since 2015',
    initials: 'KA',
  },
];
