export interface MeetingTypeOption {
  id: string;
  title: string;
  durationMinutes: number;
  description: string;
  badge: string;
}

export const MEETING_TYPES: MeetingTypeOption[] = [
  {
    id: "quick-chat",
    title: "15-Min Quick Intro",
    durationMinutes: 15,
    badge: "Quick Chat",
    description: "Brief introduction to align on goals, scope, or a quick question.",
  },
  {
    id: "discovery-call",
    title: "30-Min Discovery Call",
    durationMinutes: 30,
    badge: "Most Popular",
    description: "Discuss your website, SaaS product, timeline, and budget.",
  },
  {
    id: "project-strategy",
    title: "45-Min Project Deep Dive",
    durationMinutes: 45,
    badge: "Strategy",
    description: "Detailed architecture, product review, or technical consulting.",
  },
];

export const DAILY_SLOTS_IST = [
  "10:00",
  "11:00",
  "12:00",
  "15:00",
  "16:00",
  "17:00",
  "18:30",
  "19:30",
  "20:30",
] as const;

export function formatSlotLabel12h(slot24: string): string {
  const [hhStr, mmStr] = slot24.split(":");
  const hh = Number(hhStr);
  const mm = Number(mmStr || "0");
  const period = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${period}`;
}

export function buildIstIsoRange(
  dateKey: string,
  timeSlot: string,
  durationMinutes: number
): { startTimeIso: string; endTimeIso: string } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !/^\d{2}:\d{2}$/.test(timeSlot)) {
    return null;
  }
  const startLocal = `${dateKey}T${timeSlot}:00+05:30`;
  const startMs = Date.parse(startLocal);
  if (Number.isNaN(startMs)) return null;
  const endMs = startMs + durationMinutes * 60 * 1000;
  return {
    startTimeIso: new Date(startMs).toISOString(),
    endTimeIso: new Date(endMs).toISOString(),
  };
}
