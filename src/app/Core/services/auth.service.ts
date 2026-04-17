import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {TokenService} from "./token.service";
import {LoginRequest} from "../dto/request/LoginRequest";
import {Observable, tap} from "rxjs";
import {LoginResponse} from "../dto/response/LoginResponse";
import {CustomerRequest} from "../dto/request/CustomerRequest";
import {CustomerResponse} from "../dto/response/CustomerResponse";
import {CustomerResponseList} from "../dto/response/CustomerResponseList";
import {CustomerUpdateResponse} from "../dto/response/CustomerUpdateResponse";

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

  public signUp(request: CustomerRequest) : Observable<CustomerResponse>{
    return this.http.post<CustomerResponse>(`${apiUrl}/auth/signUp`, request);
  }
  public logout(token: string): Observable<void> {
    return this.http.post<void>(`${apiUrl}/auth/signOut`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  public getMe(id: number): Observable<CustomerResponse> {
    return this.http.get<CustomerResponse>(
      `${apiUrl}/customers/v1/api/${id}`
    );
  }

  public updateCustomer(id: number, request: CustomerRequest):
    Observable<CustomerUpdateResponse> {

    return this.http.put<CustomerUpdateResponse>(
      `${apiUrl}/customers/v1/api/${id}`,
      request
    );
  }



  public deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${apiUrl}/customers/v1/api/${id}`);
  }

  getAllCustomers(): Observable<CustomerResponseList[]> {
    return this.http.get<CustomerResponseList[]>(`${apiUrl}/customers/v1/api`);
  }

  public getCustomerById(id: number): Observable<CustomerResponse> {
    return this.http.get<CustomerResponse>(`${apiUrl}/customers/v1/api/${id}`);
  }

  // Solicitar correo de recuperación
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${apiUrl}/auth/forgot-password`, { email });
  }

  // Restablecer contraseña
  resetPassword(token: string, password: string): Observable<any> {
    return this.http.post(`${apiUrl}/auth/reset-password`, { token, password });
  }

  //Google
  googleLogin(request: { idToken: string }) {
    return this.http.post<any>(
      `${apiUrl}/auth/google`,
      request
    );
  }
}
