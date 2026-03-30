import { Injectable } from '@angular/core';
import {environment} from "../../../environment/environment.development";
import {HttpClient} from "@angular/common/http";
import {TokenService} from "./token.service";
import {LoginRequest} from "../dto/request/LoginRequest";
import {Observable, tap} from "rxjs";
import {LoginResponse} from "../dto/response/LoginResponse";
import {CustomerRequest} from "../dto/request/CustomerRequest";
import {CustomerResponse} from "../dto/response/CustomerResponse";

const {apiUrl} = environment;
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private tokenService: TokenService) { }

  public signIn(request: LoginRequest) : Observable<LoginResponse>{
    return this.http.post<LoginResponse>(`${apiUrl}/auth/signIn`, request).pipe(
      tap(response => {
        this.tokenService.saveToken(response.jwt)
      })
    );
  }

  public register(request: CustomerRequest) : Observable<CustomerResponse>{
    return this.http.post<CustomerResponse>(`${apiUrl}/auth/login`, request);
  }
}
