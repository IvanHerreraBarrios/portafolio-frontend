import { Component, OnInit } from '@angular/core';
import { OrderResponse } from "../../../../Core/dto/response/OrderResponse";
import { OrderDetailResponse } from "../../../../Core/dto/response/OrderDetailResponse";
import { OrderService } from "../../../../Core/services/order.service";
import { TokenService } from "../../../../Core/services/token.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-purchase-history',
  templateUrl: './purchase-history.component.html',
  styleUrls: ['./purchase-history.component.css'],
  standalone: false
})
export class PurchaseHistoryComponent implements OnInit {

  public orderResponseList: OrderResponse[] = [];
  public orderDetailResponseList: OrderDetailResponse[] = [];

  public email: string;
  public loadingOrders: boolean = true;

  // 🔥 estado por fila (PDF loading)
  public loadingPdfIds: Set<number> = new Set<number>();

  constructor(
    private orderService: OrderService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const info = this.tokenService.getInfoToken();

    if (!info?.CustomerId) {
      this.router.navigate(['/auth/signIn']);
      return;
    }

    this.email = info.sub;
    this.loadingOrders = true;

    this.orderService.getAllOrdersByIdCustomer(info.CustomerId)
      .subscribe({
        next: (orders) => {
          this.orderResponseList = orders;
          this.loadingOrders = false;
        },
        error: (err) => {
          console.error("Error loading orders", err);
          this.loadingOrders = false;
        }
      });
  }

  // 📄 Download PDF (por orden)
  public downloadOrderPdf(orderId: number): void {
    const info = this.tokenService.getInfoToken();
    if (!info?.sub) return;

    this.loadingPdfIds.add(orderId);

    this.orderService.getOrderReport(orderId, info.sub)
      .subscribe({
        next: (blob: Blob) => {

          // const url = window.URL.createObjectURL(blob);
          // window.open(url);
          const url = window.URL.createObjectURL(blob);

          const a = document.createElement('a');
          a.href = url;
          a.download = `order-${orderId}.pdf`;
          a.click();

          window.URL.revokeObjectURL(url);

          this.loadingPdfIds.delete(orderId);
        },
        error: (err) => {
          console.error("Error generating PDF", err);
          this.loadingPdfIds.delete(orderId);
        }
      });
  }

  // 👀 Mostrar detalle de orden
  public showOrderDetail(listOrderDetails: OrderDetailResponse[]) {
    this.orderDetailResponseList = listOrderDetails;
  }
}
