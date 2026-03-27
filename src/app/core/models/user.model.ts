/*
Modelo: Usuario
*/

import { Rol } from "./role.model";

export interface User {
  id: number;
  nombres: string;
  email: string;
  estado: string;
  rolId?: number;
  rol?: Rol;
}
