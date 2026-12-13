export type Child = {
  name: string;
  klass: string;
  id: string;
  teacher: string;
  attendance: number;
  position: string;
  outOf: number;
  feesStatus: 'Paid' | 'Pending';
  balance: number;
  average: number;
};

export const children: Child[] = [
  {
    name: 'Chinedu Okafor',
    klass: 'JSS 2',
    id: 'RCA/JSS2/047',
    teacher: 'Mrs. Folake Balogun',
    attendance: 97,
    position: '3rd',
    outOf: 42,
    feesStatus: 'Paid',
    balance: 0,
    average: 88,
  },
  {
    name: 'Adaeze Okafor',
    klass: 'Primary 4',
    id: 'RCA/PRI4/112',
    teacher: 'Mr. Tunde Salako',
    attendance: 94,
    position: '7th',
    outOf: 38,
    feesStatus: 'Pending',
    balance: 335000,
    average: 81,
  },
];

export type HomeworkItem = {
  id: number;
  child: string;
  subject: string;
  task: string;
  due: string;
  status: 'Due' | 'Submitted';
};

export const homework: HomeworkItem[] = [
  { id: 1, child: 'Chinedu Okafor', subject: 'Mathematics', task: 'Exercise 8.4 — Algebraic fractions, questions 1–15', due: 'Tomorrow', status: 'Due' },
  { id: 2, child: 'Chinedu Okafor', subject: 'Basic Science', task: 'Lab report: Separation techniques experiment', due: 'Thursday', status: 'Due' },
  { id: 3, child: 'Adaeze Okafor', subject: 'English Language', task: 'Comprehension passages 5 & 6', due: 'Wednesday', status: 'Due' },
  { id: 4, child: 'Adaeze Okafor', subject: 'Quantitative Reasoning', task: 'Worksheet 12', due: 'Monday', status: 'Submitted' },
];

export type TimetableDay = {
  day: string;
  periods: { time: string; subject: string }[];
};

export const timetable: TimetableDay[] = [
  {
    day: 'Monday',
    periods: [
      { time: '7:30', subject: 'Mathematics' },
      { time: '8:20', subject: 'English Language' },
      { time: '9:10', subject: 'Basic Science' },
      { time: '10:00', subject: 'Break' },
      { time: '10:30', subject: 'Social Studies' },
      { time: '11:20', subject: 'Computer Studies' },
    ],
  },
  {
    day: 'Tuesday',
    periods: [
      { time: '7:30', subject: 'Civic Education' },
      { time: '8:20', subject: 'Mathematics' },
      { time: '9:10', subject: 'Business Studies' },
      { time: '10:00', subject: 'Break' },
      { time: '10:30', subject: 'English Language' },
      { time: '11:20', subject: 'Physical Education' },
    ],
  },
  {
    day: 'Wednesday',
    periods: [
      { time: '7:30', subject: 'Basic Science' },
      { time: '8:20', subject: 'Mathematics' },
      { time: '9:10', subject: 'English Language' },
      { time: '10:00', subject: 'Break' },
      { time: '10:30', subject: 'Civic Education' },
      { time: '11:20', subject: 'Library' },
    ],
  },
];

export type FeeScheduleLine = {
  label: string;
  detail: string;
  amount: number;
};

export const feeSchedule: FeeScheduleLine[] = [
  { label: 'Tuition Fee', detail: 'Per term • all classes', amount: 280000 },
  { label: 'ICT & Laboratory', detail: 'Lab access & materials', amount: 35000 },
  { label: 'School Bus Service', detail: 'Optional • per term', amount: 45000 },
  { label: 'Boarding & Care', detail: 'Optional • per term', amount: 640000 },
];

export type NoticeItem = {
  id: number;
  title: string;
  date: string;
  tag: string;
};

export const notices: NoticeItem[] = [
  { id: 1, title: 'PTA general meeting holds Saturday 10 am in the main hall', date: 'Today', tag: 'Meeting' },
  { id: 2, title: 'Mid-term break: school closes Friday, boarders return Sunday 12 noon', date: 'Yesterday', tag: 'Calendar' },
  { id: 3, title: 'Second-term fee payment window opens 8 January 2027', date: '2 days ago', tag: 'Fees' },
];
