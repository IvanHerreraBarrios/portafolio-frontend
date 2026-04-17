import { Component, OnInit } from '@angular/core';
import { OrderDetailResponse } from "../../../../Core/dto/response/OrderDetailResponse";
import { OrderRequest } from "../../../../Core/dto/request/OrderRequest";
import { OrderService } from "../../../../Core/services/order.service";
import { TokenService } from "../../../../Core/services/token.service";
import { HeaderService } from "../../../../Core/services/header.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css'],
  standalone: false
})
export class ShoppingCartComponent implements OnInit {
  public orderDetailsList: OrderDetailResponse[] = [];
  public numberBill = 0;
  public orderSend = false;
  private customerId: number | null = null;
  public loadingOrder: boolean = false;

  constructor(
    private orderService: OrderService,
    private tokenService: TokenService,
    private headerService: HeaderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const info = this.tokenService.getInfoToken();
    if (!info?.CustomerId) {
      this.router.navigate(['/auth/signIn']);
      return;
    }

    this.customerId = info.CustomerId;

    // Cargar detalles del carrito desde localStorage
    const storedOrderDetails = localStorage.getItem("orderDetails");
    this.orderDetailsList = storedOrderDetails ? JSON.parse(storedOrderDetails) : [];
  }

  public registerOrder(): void {
    if (!this.customerId || this.orderDetailsList.length === 0) return;

    this.loadingOrder = true;

    const totalPrice = this.orderDetailsList.reduce(
      (sum, item) => sum + (item.total || 0),
      0
    );

    const newOrder: OrderRequest = {
      customerId: this.customerId,
      total: totalPrice,
      orderDetails: this.orderDetailsList
    };

    console.log("newOrder", newOrder);

    this.orderService.registerOrder(newOrder)
      .subscribe({
        next: (res) => {
          this.numberBill = res.id;
          this.orderSend = true;
          this.headerService.setHeaderNumberCakes();
          localStorage.removeItem("orderDetails");
          this.orderDetailsList = [];
          this.loadingOrder = false;
        },
        error: (err) => {
          console.error("Error placing order", err);
          this.loadingOrder = false;
        }
      });
  }
}
