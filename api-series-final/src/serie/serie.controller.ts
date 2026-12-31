import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { SerieService } from './serie.service.js';
import { PuntuacionDto, SerieDto } from './dto/serie.dto.js';

@Controller('api/v1/series')
export class SerieController {
  constructor(private readonly serieService: SerieService) {}

  @Post('')
  async addSerie(@Body() serieDto: SerieDto) {
    try {
      const data = await this.serieService.addSerie(serieDto);
      return {
        status: true,
        message: 'Serie created successfully.',
        results: data,
      };
    } catch (e: any) {
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Get()
  async getSeries() {
    try {
      const data = await this.serieService.getSeries();
      return {
        status: true,
        message: 'List of Series',
        results: data,
      };
    } catch (e: any) {
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Get('serie/:id')
  async getSerie(@Param('id') id: string) {
    try {
      const data = await this.serieService.getOneSerie(id);
      return {
        status: true,
        message: 'Serie with id: ' + id,
        results: data,
      };
    } catch (e: any) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Get('search')
  async getByTitleOrSynopsis(@Query('q') q: string) {
    try {
      const data = await this.serieService.getSeriesByQuery(q ?? '');
      return {
        status: true,
        message: 'List of Series matching: ' + q,
        results: data,
      };
    } catch (e: any) {
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Get('categories')
  async getCategories() {
    try {
      const data = await this.serieService.getCategorias();
      return {
        status: true,
        message: 'List of categories',
        results: data,
      };
    } catch (e: any) {
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Get('byCategory')
  async getByCategory(@Query('q') category: string) {
    try {
      const data = await this.serieService.getSeriesByCategoria(category ?? '');
      return {
        status: true,
        message: 'List of series by category: ' + category,
        results: data,
      };
    } catch (e: any) {
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Post(':id/puntuaciones')
  async addPuntuacion(
    @Param('id') id: string,
    @Body() puntuacionDto: PuntuacionDto,
  ) {
    try {
      const data = await this.serieService.addPuntuacion(id, puntuacionDto);
      return {
        status: true,
        message: 'Puntuacion added successfully.',
        results: data,
      };
    } catch (e: any) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Put('update/:id')
  async updateSerie(@Param('id') id: string, @Body() serieDto: SerieDto) {
    try {
      const data = await this.serieService.updateSerie(id, serieDto);
      return {
        status: true,
        message: 'Serie updated successfully.',
        results: data,
      };
    } catch (e: any) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Patch('update/:id')
  async patchSerie(
    @Param('id') id: string,
    @Body() partialSerieDto: Partial<SerieDto>,
  ) {
    try {
      const data = await this.serieService.patchSerie(id, partialSerieDto);
      return {
        status: true,
        message: 'Serie patched successfully.',
        results: data,
      };
    } catch (e: any) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }

  @Delete('delete/:id')
  async deleteSerie(@Param('id') id: string) {
    try {
      const data = await this.serieService.deleteSerie(id);
      return {
        status: true,
        message: 'Serie deleted successfully.',
        results: data,
      };
    } catch (e: any) {
      if (e instanceof NotFoundException) throw e;
      throw new BadRequestException({
        status: false,
        message: e.message,
        results: null,
      });
    }
  }
}
