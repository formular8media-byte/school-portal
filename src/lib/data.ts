import { supabase } from '@/lib/supabaseClient';

export type StudentRow = {
  id: number;
  student: string;
  klass: string;
  parent: string;
  totalDue: number;
  totalPaid: number;
  status: 'Paid' | 'Pending';
};

export type ApplicantRow = {
  id: number;
  student: string;
  klass: string;
  parent: string;
  reference: string;
  status: string;
};

export const FEES = {
  tuition: 280000,
  ictLab: 35000,
  bus: 45000,
};
export const FEES_TOTAL = FEES.tuition + FEES.ictLab + FEES.bus;
export const APPLICATION_FEE = 15000;

export const DEMO_STUDENT = {
  name: 'Chinedu Okafor',
  klass: 'JSS 2',
  pin: '8842',
  id: 'RCA/JSS2/047',
};

export const formatNaira = (n: number) =>
  '₦' + n.toLocaleString('en-NG', { maximumFractionDigits: 0 });

export const subjects = [
  { subject: 'Mathematics', score: 88, grade: 'A' },
  { subject: 'English Language', score: 84, grade: 'A' },
  { subject: 'Basic Science', score: 91, grade: 'A' },
  { subject: 'Social Studies', score: 79, grade: 'B' },
  { subject: 'Civic Education', score: 86, grade: 'A' },
  { subject: 'Business Studies', score: 82, grade: 'A' },
  { subject: 'Computer Studies', score: 94, grade: 'A' },
];

export const adminSummary = {
  collected: 48650000,
  rate: 89,
  applicants: 37,
};

/* ---------- Textbook shop ---------- */

export type Book = {
  id: number;
  title: string;
  subject: string;
  klass: string;
  price: number;
  tag?: string;
};

export const books: Book[] = [
  { id: 1, title: 'New General Mathematics JSS 2', subject: 'Mathematics', klass: 'JSS 2', price: 6500, tag: 'Required' },
  { id: 2, title: 'Intensive English for JSS', subject: 'English', klass: 'JSS 2', price: 5800, tag: 'Required' },
  { id: 3, title: 'Basic Science Made Easy', subject: 'Basic Science', klass: 'JSS 2', price: 4900, tag: 'Required' },
  { id: 4, title: 'Civic Education for Junior Sec.', subject: 'Civic Education', klass: 'JSS 2', price: 4200 },
  { id: 5, title: 'Business Studies Workbook', subject: 'Business Studies', klass: 'JSS 2', price: 3900 },
  { id: 6, title: 'Computer Studies & Coding (Python)', subject: 'Computer Studies', klass: 'JSS 2', price: 5500, tag: 'New Edition' },
  { id: 7, title: 'Crest Agricultural Science', subject: 'Agricultural Science', klass: 'JSS 2', price: 4600 },
  { id: 8, title: 'RCA Student Handbook & Diary', subject: 'General', klass: 'All', price: 2500, tag: 'Required' },
];

/* ---------- Bus route tracker ---------- */

export type BusRoute = {
  id: string;
  name: string;
  stops: { name: string; time: string }[];
  driver: string;
  plate: string;
  currentStop: number;
  status: 'On Route' | 'At School' | 'Morning Pickup';
};

export const busRoutes: BusRoute[] = [
  {
    id: 'R1', name: 'Route 1 — Wuse II / Maitama', driver: 'Mr. Musa Ibrahim', plate: 'ABJ-419-XA',
    status: 'On Route', currentStop: 2,
    stops: [
      { name: 'Aguiyi Ironsi Junction', time: '6:45 am' },
      { name: 'Yobe Street, Wuse II', time: '6:58 am' },
      { name: 'Aminu Kano Crescent', time: '7:06 am' },
      { name: 'Gana Street, Maitama', time: '7:15 am' },
      { name: 'RCA Campus Gate', time: '7:30 am' },
    ],
  },
  {
    id: 'R4', name: 'Route 4 — Gwarinpa / Life Camp', driver: 'Mr. Danladi Yakubu', plate: 'ABJ-772-KD',
    status: 'Morning Pickup', currentStop: 1,
    stops: [
      { name: '3rd Avenue Junction', time: '6:35 am' },
      { name: 'Ekukinam Street', time: '6:52 am' },
      { name: 'Life Camp Gate', time: '7:05 am' },
      { name: 'Jabi Motor Park', time: '7:18 am' },
      { name: 'RCA Campus Gate', time: '7:32 am' },
    ],
  },
  {
    id: 'R5', name: 'Route 5 — Garki / Asokoro', driver: 'Mr. Sunday Attah', plate: 'ABJ-305-BU',
    status: 'On Route', currentStop: 3,
    stops: [
      { name: 'Area 3 Junction', time: '6:40 am' },
      { name: 'Central Business District', time: '6:55 am' },
      { name: 'Garki Market', time: '7:03 am' },
      { name: 'Yakubu Gowon Crescent', time: '7:14 am' },
      { name: 'RCA Campus Gate', time: '7:28 am' },
    ],
  },
];

/* ---------- CBT exam portal ---------- */

export type CbtQuestion = {
  id: number;
  subject: string;
  question: string;
  options: string[];
  answer: number;
};

export const cbtQuestions: CbtQuestion[] = [
  { id: 1, subject: 'Mathematics', question: 'Simplify: 45 ÷ (3 + 6) × 2', options: ['10', '5', '12', '9'], answer: 0 },
  { id: 2, subject: 'Mathematics', question: 'What is 35% of ₦8,000?', options: ['₦2,400', '₦2,800', '₦3,200', '₦2,600'], answer: 1 },
  { id: 3, subject: 'Mathematics', question: 'The sum of angles in a triangle is', options: ['90°', '180°', '270°', '360°'], answer: 1 },
  { id: 4, subject: 'English', question: 'Choose the correct option: She ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1 },
  { id: 5, subject: 'English', question: 'What is the antonym of "generous"?', options: ['Kind', 'Stingy', 'Wealthy', 'Gentle'], answer: 1 },
  { id: 6, subject: 'English', question: 'The plural of "crisis" is', options: ['crisises', 'crises', 'crisus', 'crisi'], answer: 1 },
  { id: 7, subject: 'Basic Science', question: 'Water changes to vapour through the process of', options: ['condensation', 'evaporation', 'freezing', 'filtration'], answer: 1 },
  { id: 8, subject: 'Basic Science', question: 'Which organ pumps blood around the body?', options: ['Lungs', 'Liver', 'Heart', 'Kidneys'], answer: 2 },
  { id: 9, subject: 'Basic Science', question: 'The third planet from the Sun is', options: ['Mars', 'Venus', 'Saturn', 'Earth'], answer: 3 },
  { id: 10, subject: 'Basic Science', question: 'A Young one of a frog is called a', options: ['larva', 'tadpole', 'cub', 'fry'], answer: 1 },
];

export const CBT_DURATION_SECONDS = 5 * 60;

export const students: StudentRow[] = [
  { id: 1, student: 'Chinedu Okafor', klass: 'JSS 2', parent: 'Mr. Emeka Okafor', totalDue: 360000, totalPaid: 360000, status: 'Paid' },
  { id: 2, student: 'Aisha Mohammed', klass: 'Primary 5', parent: 'Alhaji Sani Mohammed', totalDue: 330000, totalPaid: 330000, status: 'Paid' },
  { id: 3, student: 'Tolu Adeyemi', klass: 'JSS 1', parent: 'Mrs. Funke Adeyemi', totalDue: 340000, totalPaid: 0, status: 'Pending' },
  { id: 4, student: 'Blessing Nwosu', klass: 'SS 1', parent: 'Mr. Chidi Nwosu', totalDue: 385000, totalPaid: 385000, status: 'Paid' },
  { id: 5, student: 'Emeka Obi', klass: 'Nursery 2', parent: 'Mrs. Adaugo Obi', totalDue: 290000, totalPaid: 0, status: 'Pending' },
  { id: 6, student: 'Zainab Yusuf', klass: 'Primary 3', parent: 'Alhaji Musa Yusuf', totalDue: 320000, totalPaid: 320000, status: 'Paid' },
  { id: 7, student: 'Ifeanyi Balogun', klass: 'JSS 3', parent: 'Mrs. Folake Balogun', totalDue: 355000, totalPaid: 0, status: 'Pending' },
  { id: 8, student: 'Hauwa Garba', klass: 'Primary 1', parent: 'Mallam Aliyu Garba', totalDue: 310000, totalPaid: 310000, status: 'Paid' },
  { id: 9, student: 'Oluwaseun Aina', klass: 'SS 2', parent: 'Dr. Segun Aina', totalDue: 390000, totalPaid: 390000, status: 'Paid' },
  { id: 10, student: 'Kenechi Umeh', klass: 'JSS 2', parent: 'Mr. Ikenna Umeh', totalDue: 360000, totalPaid: 0, status: 'Pending' },
  { id: 11, student: 'Fatima Bello', klass: 'Primary 4', parent: 'Mrs. Zainab Bello', totalDue: 335000, totalPaid: 335000, status: 'Paid' },
  { id: 12, student: 'David Chukwu', klass: 'SS 3', parent: 'Mrs. Ngozi Chukwu', totalDue: 400000, totalPaid: 0, status: 'Pending' },
];

export const initialApplicants: ApplicantRow[] = [
  { id: 1, student: 'Amara Eze', klass: 'JSS 1', parent: 'Mr. Obinna Eze', reference: 'RCA-2027-0148', status: 'Under Review' },
  { id: 2, student: 'Fatima Bello', klass: 'Primary 4', parent: 'Mrs. Zainab Bello', reference: 'RCA-2027-0149', status: 'Under Review' },
  { id: 3, student: 'David Adeyemi', klass: 'SS 1', parent: 'Dr. Kunle Adeyemi', reference: 'RCA-2027-0150', status: 'Under Review' },
];

let applicationCounter = 184;
const seenRefs = new Set<string>(initialApplicants.map((a) => a.reference));

export async function saveApplicationToDb(app: {
  student_name: string;
  class_applying: string;
  parent_name: string;
  whatsapp: string;
  previous_school: string;
  reference: string;
  status: string;
}) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('rca_applications').insert(app);
  if (error) throw error;
}

export async function savePaymentToDb(p: {
  student_name: string;
  student_class: string;
  reference: string;
  amount: number;
  method: string;
  status: string;
}) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('rca_payments').insert(p);
  if (error) throw error;
}

export async function saveOrderToDb(o: {
  student_name: string;
  student_class: string;
  items: string;
  total: number;
  status: string;
}) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('rca_orders').insert(o);
  if (error) throw error;
}

export type NewsRow = {
  id: string;
  title: string;
  body: string;
  category: string;
  author: string;
  created_at: string;
};

export async function fetchNews(): Promise<NewsRow[]> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase
    .from('rca_news')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function saveNewsToDb(n: {
  title: string;
  body: string;
  category: string;
  author: string;
}) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('rca_news').insert(n);
  if (error) throw error;
}

export function nextReference() {
  let ref = '';
  do {
    ref = `RCA-2027-0${applicationCounter}`;
    applicationCounter += 1;
  } while (seenRefs.has(ref));
  seenRefs.add(ref);
  return ref;
}
