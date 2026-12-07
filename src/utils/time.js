export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

export function todayAt(hhmm) {
  const d = new Date();
  const [h, m] = hhmm.split(':').map(Number);
  d.setHours(h, m, 0, 0);
  return d;
}

export function isStoreOpen(store, now) {
  const t = minutesOfDay(now);
  const { open, close } = store.openingHours;
  return t >= toMinutes(open) && t < toMinutes(close);
}

export function getSlotStatus(slot, now, prepTime = 0) {
  const t = minutesOfDay(now);
  const start = toMinutes(slot.start);
  if (t >= start) return { available: false, reason: 'Passed' };
  if (t + prepTime > start) return { available: false, reason: 'Too soon' };
  return { available: true, reason: '' };
}

export function getNextSlot(slots, now, prepTime = 0) {
  return slots.find((slot) => getSlotStatus(slot, now, prepTime).available) || null;
}

export function slotLabel(slot) {
  return `${slot.start} – ${slot.end}`;
}

const pad = (n) => (n < 10 ? `0${n}` : `${n}`);

export function formatTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDateTime(iso) {
  const d = new Date(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} · ${formatTime(d)}`;
}
