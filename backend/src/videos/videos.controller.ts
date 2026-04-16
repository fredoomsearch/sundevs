import { Controller, Get } from '@nestjs/common';
import { VideosService } from './videos.service';
import { VideoResponseDto } from './dto/video-response.dto';

@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  /**
   * GET /api/videos
   * Retorna todos los videos transformados, ordenados por hypeScore descendente.
   */
  @Get()
  getVideos(): VideoResponseDto[] {
    return this.videosService.getVideos();
  }
}
