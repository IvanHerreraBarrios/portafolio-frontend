import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {Observable} from "rxjs";
import {BrandResponse} from "../dto/response/BrandResponse";
const {apiUrl} = environment;

@Injectable({
  providedIn: 'root'
})
export class BrandService {

  constructor(private http: HttpClient) { }

  public getAllBrands(): Observable<BrandResponse[]> {
    return this.http.get<BrandResponse[]>(`${apiUrl}/brands/v1/api`);
  }

}
