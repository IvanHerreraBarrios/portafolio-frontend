import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {environment} from "../../../environments/environment";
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
    return this.http.get<OrderResponse[]>(`${apiUrl}/orders/v1/api/customer/${idCustomer}/orders`);
  }

  public getOrderReport(orderId: number, email: string): Observable<Blob> {
    return this.http.get(`${apiUrl}/orders/${orderId}/pdf?email=${email}`, {
      responseType: 'blob'
    });
  }


}
