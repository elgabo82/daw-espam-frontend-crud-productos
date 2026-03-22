/*
Modelo: Usuario
*/

import { Role } from "./role.model";

export interface User {
  id: number;
  nombres: string;
  email: string;
  estado: string;
  rol?: Role;
  rolId?: number;
}
