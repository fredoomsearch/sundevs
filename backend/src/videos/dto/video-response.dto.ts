/**
 * DTO limpio que el frontend consume.
 * Alineado al user story: solo miniatura, título, autor,
 * tiempo relativo de publicación y nivel de hype.
 *
 * Toda la lógica de transformación ocurre en el servicio.
 */
/**
 * DTO EXACTO User Story Sundevs - SOLO 6 campos
 */ 
// JSON TRANSFORMADO Y LIMPIO
export interface VideoResponseDto {
  id: string;
  title: string;
  author: string;
  thumbnailUrl: string;
  publishedRelative: string; // e.g. "Hace 5 días"
  hypeScore: number;
}
