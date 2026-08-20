export interface ConsultationSlot {
  value: string;
  label: string;
}

const SLOT_HOURS = [11, 14, 16, 18];
const WEEKEND_DAYS = new Set([0, 6]);

// Generates the next few bookable weekday slots at fixed daily hours. A real
// scheduling backend (advisor availability, timezone handling) is a follow-up —
// this keeps the booking flow honest and functional without fabricating a full
// calendar integration.
export function buildUpcomingSlots(days = 5, from: Date = new Date()): ConsultationSlot[] {
  const slots: ConsultationSlot[] = [];
  const cursor = new Date(from);
  cursor.setDate(cursor.getDate() + 1);

  while (slots.length < days * SLOT_HOURS.length) {
    if (!WEEKEND_DAYS.has(cursor.getDay())) {
      for (const hour of SLOT_HOURS) {
        const slotDate = new Date(cursor);
        slotDate.setHours(hour, 0, 0, 0);
        const label = new Intl.DateTimeFormat("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        }).format(slotDate);
        slots.push({ value: slotDate.toISOString(), label });
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return slots.slice(0, days * SLOT_HOURS.length);
}
