import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {CakeRequest} from "../dto/request/CakeRequest";
import {CakeResponse} from "../dto/response/CakeResponse";
import {environment} from "../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) { }

  public send(request: CakeRequest): Observable<CakeResponse>{
    return this.http.post<CakeResponse>(`${environment.apiUrl}/cakes/v1/api`, request).pipe()
  }

  public getCakes() : Observable<CakeResponse[]>{
    return this.http.get<CakeResponse[]>(`${environment.apiUrl}/cakes/v1/api`);
  }

  public deleteCake(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/cakes/v1/api/${id}`);
  }

  public updateCake(id: number, request: CakeRequest): Observable<CakeResponse> {
    return this.http.put<CakeResponse>(
      `${environment.apiUrl}/cakes/v1/api/${id}`,
      request
    );
  }


}
