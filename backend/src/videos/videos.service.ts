import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';
import { VideoResponseDto } from './dto/video-response.dto';
import { getRelativeTime } from '../common/utils/relative-time';

interface RawVideoItem {
  id: string;
  snippet: {
    title: string;
    channelTitle: string;
    publishedAt: string;
    thumbnails: {
      high: {
        url: string;
      };
    };
  };
  statistics: {
    viewCount: string;
    likeCount: string;
    commentCount?: string; // Puede no existir
  };
}

interface MockApiResponse {
  kind: string;
  items: RawVideoItem[];
}

@Injectable()
export class VideosService {
  private readonly dataPath = join(__dirname, '..', '..', 'data', 'mock-youtube-api.json');

  /**
   * Lee el JSON mock, lo transforma al DTO limpio,
   * calcula hypeScore y ordena descendente.
   */
  getVideos(): VideoResponseDto[] {
    let rawData: MockApiResponse;

    try {
      const fileContent = readFileSync(this.dataPath, 'utf-8');
      rawData = JSON.parse(fileContent);
    } catch (error) {
      throw new InternalServerErrorException(
        'No se pudo leer o parsear el archivo de datos mock.',
      );
    }

    if (!rawData?.items || !Array.isArray(rawData.items)) {
      throw new InternalServerErrorException(
        'El archivo mock no contiene un array de items válido.',
      );
    }

    const videos: VideoResponseDto[] = rawData.items.map((item) =>
      this.transformItem(item),
    );

    // Ordenar por hypeScore descendente
    videos.sort((a, b) => b.hypeScore - a.hypeScore);

    return videos;
  }

  /**
   * Transforma un ítem crudo del mock al DTO limpio.
   */
  private transformItem(item: RawVideoItem): VideoResponseDto {
    const views = parseInt(item.statistics.viewCount, 10) || 0;
    const likes = parseInt(item.statistics.likeCount, 10) || 0;
    const commentsStr = item.statistics.commentCount;
    const comments = commentsStr !== undefined ? parseInt(commentsStr, 10) || 0 : -1;

    const hypeScore = this.calculateHype(
      item.snippet.title,
      views,
      likes,
      comments,
    );

      return {
        id: item.id,
        title: item.snippet.title,
        author: item.snippet.channelTitle,
        thumbnailUrl: item.snippet.thumbnails.high.url,
        publishedRelative: getRelativeTime(item.snippet.publishedAt),
        hypeScore: Math.round(hypeScore * 10000) / 10000, // 4 decimales
      };
  }

  /**
   * Cálculo del Hype Score:
   * - Base: (likes + comments) / views
   * - Si el título contiene "tutorial" (case-insensitive): multiplicar por 2
   * - Si no existe la propiedad commentCount: hypeScore = 0
   * - Si views === 0: hypeScore = 0 (evitar división por cero)
   */
  private calculateHype(
    title: string,
    views: number,
    likes: number,
    comments: number,
  ): number {
    // Si no existe commentCount (marcado con -1)
    if (comments === -1) return 0;

    // Evitar división por cero
    if (views === 0) return 0;

    let score = (likes + comments) / views;

    // Bonus tutorial: case-insensitive
    if (/tutorial/i.test(title)) {
      score *= 2;
    }

    return score;
  }
}
