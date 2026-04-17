import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {OrderDetailRequest} from "../dto/request/OrderDetailRequest";


@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  private headerNumberCakes = new BehaviorSubject<number>(0);
  public readonly  getNumberCakes: Observable<any> = this.headerNumberCakes.asObservable();


  constructor() { }

  public setHeaderNumberCakes() {
    let count: number = 0;
    const data = localStorage.getItem('orderDetails');
    let orderDetailList: Array<OrderDetailRequest> = data ? JSON.parse(data) : [];

    if(!orderDetailList){
      this.headerNumberCakes.next(0);
      return;
    }

    orderDetailList.forEach(orderDetail => { count += orderDetail.quantity; });
    this.headerNumberCakes.next(count);
  }
}
