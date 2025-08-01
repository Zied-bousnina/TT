// utils/dateUtils.js
export function formatRelativeDate(isoDateStr) {
  const date = new Date(isoDateStr);
  const now = new Date();
  const diff = now - date;

  const seconds = Math.floor(diff / 1000);
  const days = Math.floor(seconds / (3600 * 24));

  if (days === 0) return "Aujourd’hui";
  if (days === 1) return "Il y a 1 jour";
  if (days < 7) return `Il y a ${days} jours`;

  const weeks = Math.floor(days / 7);
  if (days < 30) return `Il y a ${weeks} semaine${weeks > 1 ? 's' : ''}`;

  const months = Math.floor(days / 30);
  if (days < 365) return `Il y a ${months} mois`;

  const years = Math.floor(days / 365);
  return `Il y a ${years} an${years > 1 ? 's' : ''}`;
}
