export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-03', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'Alice Johnson', date: '2026-12-03', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'สมหญิง รักเรียน', date: '2026-12-03', startHour: 10, hours: 1 },
  { id: 4, room: 'R401', bookedBy: 'Bob Smith', date: '2026-12-04', startHour: 8, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'นภา สุขใจ', date: '2026-12-04', startHour: 14, hours: 2 },
  { id: 6, room: 'R402', bookedBy: 'สมชาย ใจดี', date: '2026-12-04', startHour: 15, hours: 1 },
  { id: 7, room: 'R302', bookedBy: 'Alice Johnson', date: '2026-12-05', startHour: 9, hours: 2 },
  { id: 8, room: 'R401', bookedBy: 'ธนพล มั่นคง', date: '2026-12-05', startHour: 11, hours: 3 },
  { id: 9, room: 'R402', bookedBy: 'Charlie Brown', date: '2026-12-05', startHour: 16, hours: 2 },
  { id: 10, room: 'R301', bookedBy: 'วิภา แสนดี', date: '2026-12-05', startHour: 10, hours: 4 },
];