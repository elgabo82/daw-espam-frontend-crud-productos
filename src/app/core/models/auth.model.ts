/*
Interface: Auth
*/

import { User } from "./user.model";


export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  ok: boolean;
  mensaje: string;
  datos: {
    usuario: User;
    token: string;
  };
}
