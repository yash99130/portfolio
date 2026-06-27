export const BOOKING_DETAILS = [
  {
    icon: 'fas fa-clock',
    label: 'Duration',
    value: '30 minutes',
  },
  {
    icon: 'fas fa-comments',
    label: "What we'll cover",
    value: 'Your idea, tech fit, timeline & next steps',
  },
  {
    icon: 'fas fa-check-circle',
    label: 'No commitment',
    value: 'Free, no-strings-attached chat',
  },
  {
    icon: 'fas fa-video',
    label: 'Meeting',
    value: 'Google Meet (link in invite)',
  },
];

export const BOOKED_DATES = [
  '2026-06-26',
  '2026-06-27',
  '2026-07-01',
  '2026-07-04',
];

const BASE_SLOTS = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
];

const BOOKED_SLOTS_BY_DATE = {
  '2026-06-24': ['9:30 AM', '1:00 PM', '3:30 PM'],
  '2026-06-25': ['10:00 AM', '2:00 PM', '4:30 PM'],
  '2026-06-30': ['11:30 AM', '1:30 PM'],
};

export function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isDateBooked(date) {
  return BOOKED_DATES.includes(formatDateKey(date));
}

export function isDateAvailable(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const check = new Date(date);
  check.setHours(0, 0, 0, 0);
  const day = check.getDay();
  return check >= today && day !== 0 && !isDateBooked(check);
}

export function getTimeSlotsForDate(date) {
  const key = formatDateKey(date);
  const booked = BOOKED_SLOTS_BY_DATE[key] ?? [];
  return BASE_SLOTS.map((time) => ({
    time,
    booked: booked.includes(time),
  }));
}

export function formatDisplayDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export function formatShortDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
