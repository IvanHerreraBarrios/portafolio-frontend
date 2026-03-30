import { Injectable } from '@angular/core';
import { getCookie, setCookie } from 'typescript-cookie';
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

  public getInfoToken(): CustomerJwtDto {
    const token = getCookie("token");
    return jwtDecode<CustomerJwtDto>(token);
  }
}
