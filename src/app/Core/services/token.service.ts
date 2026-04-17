import { Injectable } from '@angular/core';
import {getCookie, removeCookie, setCookie} from 'typescript-cookie';
import {CustomerJwtDto} from "../dto/CustomerJwtDto";
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }

  public getToken() : string | undefined {
    return getCookie("token");
  }

  public saveToken(token: string): void {
    let hour = new Date(new Date().getTime() + 59 * 60 * 10000);
    setCookie("token", token, { expires: hour, path: "/" });
  }

  public clearToken(): void {
    //setCookie("token", "", { expires: new Date(0), path: "/" });
    removeCookie("token", { path: "/" });
  }


  public getInfoToken(): CustomerJwtDto | null {
    const token = getCookie("token");

    if (!token || typeof token !== 'string' || token.trim() === '') {
      return null;
    }

    try {
      return jwtDecode(token) as CustomerJwtDto;
    } catch (error) {
      console.error('Token inválido:', error);
      return null;
    }
  }
}
