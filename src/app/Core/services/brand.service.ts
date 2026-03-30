import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../environment/environment.development";
import {Observable} from "rxjs";
const {apiUrl} = environment;

@Injectable({
  providedIn: 'root'
})
export class BrandService {

  constructor(private http: HttpClient) { }

  public getAllBrands(): Observable<BrandRequest[]> {
    return this.http.get<BrandRequest[]>(`${apiUrl}/brands/v1/api`);
  }

}
