import { Schema } from 'mongoose';

const CategoriaSchema = new Schema(
  {
    nombre: { type: String, required: true },
    imagen: { type: String, required: true },
  },
  { _id: false },
);

const PuntuacionSchema = new Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    puntuacion: { type: Number, required: true, min: 1, max: 10 },
    fecha: { type: Date, default: Date.now },
  },
  { _id: false },
);

export const SerieSchema = new Schema(
  {
    imagenes: [{ type: String, required: true }],
    titulo: { type: String, required: true, index: true },
    categorias: { type: [CategoriaSchema], required: true },
    numeroCapitulos: { type: Number, required: true, min: 1 },
    fechaEmision: { type: Date, required: true },
    sinopsis: { type: String, required: true },
    puntuaciones: { type: [PuntuacionSchema], default: [] },
    mediaPuntuacion: { type: Number, default: 0 },
  },
  { versionKey: false, timestamps: true },
);
