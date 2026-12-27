export interface Categoria {
  nombre: string;
  imagen: string;
}

export interface Serie {
  _id: string;
  titulo: string;
  imagenes: string[];
  categorias: Categoria[];
  numeroCapitulos: number;
  fechaEmision: Date | string;
  sinopsis: string;
}
