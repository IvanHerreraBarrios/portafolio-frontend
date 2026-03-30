import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {environment} from "../../../environment/environment.development";
import {HttpClient} from "@angular/common/http";
import {OrderSaveResponse} from "../dto/response/OrderSaveResponse";
import {OrderRequest} from "../dto/request/OrderRequest";
import {OrderResponse} from "../dto/response/OrderResponse";
const {apiUrl} = environment;

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient) { }

  public registerOrder(orderNew: OrderRequest): Observable<OrderSaveResponse>{
    return this.http.post<OrderSaveResponse>(`${apiUrl}/orders/v1/api`, orderNew);
  }

  public getAllOrdersByIdCustomer(idCustomer: number): Observable<OrderResponse[]>{
    return this.http.get<OrderResponse[]>(`${apiUrl}/customers/v1/api/${idCustomer}`);
  }
}
