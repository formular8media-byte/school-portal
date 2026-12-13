export const attendanceToday = {
  present: 1146,
  late: 31,
  absent: 23,
  total: 1200,
};

export const enrollment: { klass: string; students: number }[] = [
  { klass: 'Nursery', students: 128 },
  { klass: 'Primary 1-2', students: 236 },
  { klass: 'Primary 3-4', students: 214 },
  { klass: 'Primary 5-6', students: 188 },
  { klass: 'JSS 1-3', students: 264 },
  { klass: 'SS 1-3', students: 170 },
];

export const revenueTrend: { month: string; amount: number }[] = [
  { month: 'Sep', amount: 38200000 },
  { month: 'Oct', amount: 41300000 },
  { month: 'Nov', amount: 44900000 },
  { month: 'Dec', amount: 48650000 },
];

export type Transaction = {
  id: string;
  student: string;
  klass: string;
  amount: number;
  method: string;
  time: string;
  status: 'Verified' | 'Processing';
};

export const recentTransactions: Transaction[] = [
  { id: 'TXN-9041', student: 'Chinedu Okafor', klass: 'JSS 2', amount: 360000, method: 'Card', time: 'Today, 9:14 am', status: 'Verified' },
  { id: 'TXN-9040', student: 'Aisha Mohammed', klass: 'Primary 5', amount: 330000, method: 'Bank Transfer', time: 'Today, 8:02 am', status: 'Verified' },
  { id: 'TXN-9039', student: 'Blessing Nwosu', klass: 'SS 1', amount: 385000, method: 'Card', time: 'Yesterday, 4:47 pm', status: 'Verified' },
  { id: 'TXN-9038', student: 'Zainab Yusuf', klass: 'Primary 3', amount: 320000, method: 'USSD', time: 'Yesterday, 2:15 pm', status: 'Verified' },
  { id: 'TXN-9037', student: 'Oluwaseun Aina', klass: 'SS 2', amount: 390000, method: 'Bank Transfer', time: 'Yesterday, 11:30 am', status: 'Processing' },
];

export const admissionPipeline = [
  { stage: 'Applications Received', count: 41, tint: 'bg-navy-50 text-navy-700' },
  { stage: 'Assessment Scheduled', count: 17, tint: 'bg-sky-50 text-sky-700' },
  { stage: 'Offers Sent', count: 9, tint: 'bg-emerald-50 text-emerald-700' },
  { stage: 'Enrolled', count: 6, tint: 'bg-gold-100 text-gold-700' },
];

export const fmtMillions = (n: number) => '₦' + (n / 1_000_000).toFixed(1) + 'M';
