/*
Modelo: Productos
*/

import { Category } from "./category.model";

export interface Product {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  categoria?: Category;
  categoriaId?: number;
}
