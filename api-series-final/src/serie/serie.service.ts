import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Serie } from './interfaces/serie.interfaces.interface.js';
import { SerieDto } from './dto/serie.dto.js';

@Injectable()
export class SerieService {
  constructor(
    @InjectModel('Serie') private readonly serieModel: Model<Serie>,
  ) {}

  async addSerie(serieDto: SerieDto): Promise<Serie> {
    const serie = new this.serieModel(serieDto);
    return await serie.save();
  }

  async getSeries(): Promise<Serie[]> {
    return await this.serieModel.find().exec();
  }

  async getOneSerie(id: string): Promise<Serie> {
    const serie = await this.serieModel.findById(id).exec();
    if (!serie) {
      throw new NotFoundException({
        status: false,
        message: 'Serie not found',
        results: null,
      });
    }
    return serie;
  }

  async getSeriesByQuery(query: string): Promise<Serie[]> {
    const regex = new RegExp(query, 'i');
    return await this.serieModel
      .find({
        $or: [{ titulo: regex }, { sinopsis: regex }],
      })
      .exec();
  }

  async updateSerie(id: string, serieDto: SerieDto): Promise<Serie> {
    const updatedSerie = await this.serieModel
      .findByIdAndUpdate(id, { $set: serieDto }, { returnDocument: 'after' })
      .exec();
    if (!updatedSerie) {
      throw new NotFoundException({
        status: false,
        message: 'Serie not found',
        results: null,
      });
    }
    return updatedSerie;
  }

  async patchSerie(
    id: string,
    partialSerieDto: Partial<SerieDto>,
  ): Promise<Serie> {
    const patchedSerie = await this.serieModel
      .findByIdAndUpdate(
        id,
        { $set: partialSerieDto },
        { returnDocument: 'after' },
      )
      .exec();
    if (!patchedSerie) {
      throw new NotFoundException({
        status: false,
        message: 'Serie not found',
        results: null,
      });
    }
    return patchedSerie;
  }

  async deleteSerie(id: string): Promise<Serie> {
    const deletedSerie = await this.serieModel.findByIdAndDelete(id).exec();
    if (!deletedSerie) {
      throw new NotFoundException({
        status: false,
        message: 'Serie not found',
        results: null,
      });
    }
    return deletedSerie;
  }

  async getCategorias() {
    return await this.serieModel
      .aggregate([
        { $unwind: '$categorias' },
        {
          $group: {
            _id: '$categorias.nombre',
            nombre: { $first: '$categorias.nombre' },
            imagen: { $first: '$categorias.imagen' },
          },
        },
        { $project: { _id: 0, nombre: 1, imagen: 1 } },
      ])
      .exec();
  }

  async getSeriesByCategoria(categoria: string): Promise<Serie[]> {
    const regex = new RegExp(categoria, 'i');
    return await this.serieModel.find({ 'categorias.nombre': regex }).exec();
  }
}
