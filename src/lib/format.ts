import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday } from "date-fns";
import { es } from "date-fns/locale";

export function formatFriendlyDate(iso: string): string {
  const date = new Date(iso);
  if (isToday(date)) return "Hoy";
  if (isTomorrow(date)) return "Mañana";
  if (isYesterday(date)) return "Ayer";
  return format(date, "EEEE, d 'de' MMM", { locale: es });
}

export function formatRelativeTime(iso: string): string {
  return formatDistanceToNow(new Date(iso), { addSuffix: true, locale: es });
}

export function formatSpotsLeft(capacity: number, participantCount: number): string {
  const remaining = Math.max(capacity - participantCount, 0);
  if (remaining === 0) return "Completo";
  if (remaining === 1) return "1 lugar disponible";
  return `${remaining} lugares disponibles`;
}
