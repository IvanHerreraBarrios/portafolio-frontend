import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {environment} from "../../../environment/environment.development";
import {HttpClient} from "@angular/common/http";
import {CakeRequest} from "../dto/request/CakeRequest";
import {CakeResponse} from "../dto/response/CakeResponse";
const {apiUrl} = environment;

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


}
