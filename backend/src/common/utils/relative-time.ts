/**
 * Calcula la diferencia de tiempo relativa entre una fecha y "ahora".
 * Implementación pura en JavaScript nativo, sin librerías externas.
 */
export function getRelativeTime(dateString: string): string {
  const now = Date.now();
  const then = new Date(dateString).getTime();

  if (isNaN(then)) {
    return 'Fecha desconocida';
  }

  const diffMs = now - then;

  // Si la fecha es futura
  if (diffMs < 0) {
    return 'Justo ahora';
  }

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return 'Hace unos segundos';
  if (minutes < 60) return `Hace ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
  if (hours < 24) return `Hace ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
  if (days < 7) return `Hace ${days} ${days === 1 ? 'día' : 'días'}`;
  if (weeks < 5) return `Hace ${weeks} ${weeks === 1 ? 'semana' : 'semanas'}`;
  if (months < 12) return `Hace ${months} ${months === 1 ? 'mes' : 'meses'}`;
  return `Hace ${years} ${years === 1 ? 'año' : 'años'}`;
}
