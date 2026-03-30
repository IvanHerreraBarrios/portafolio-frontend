import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";


@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  private headerNumberCakes = new BehaviorSubject<number>(0);
  public readonly  getNumberCakes: Observable<any> = this.headerNumberCakes.asObservable();


  constructor() { }

  public setHeaderNumberCakes(value: number) {
    let count: number = 0;
    let orderDetailList:Array<OrderDetailRequest> = JSON.parse(localStorage.getItem('orderDetails'));

    if(!orderDetailList){
      this.headerNumberCakes.next(0);
      return;
    }

    orderDetailList.forEach(orderDetail => { count += orderDetail.quantity; });
    this.headerNumberCakes.next(count);
  }
}
