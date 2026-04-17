import { Component } from '@angular/core';
import {Subscription} from "rxjs";
import {TokenService} from "../../../Core/services/token.service";
import {HeaderService} from "../../../Core/services/header.service";
import {Router, RouterLink} from "@angular/router";
import {AuthService} from "../../../Core/services/auth.service";
import {removeCookie} from "typescript-cookie";
import { CommonModule } from '@angular/common';
import {OrderDetailResponse} from "../../../Core/dto/response/OrderDetailResponse"; // 👈 AQUI

@Component({
  selector: 'app-header',
  standalone: true, // 👈 AGREGA ESTO (muy importante)
  imports: [
    CommonModule,   // 👈 AQUI VA
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})



export class HeaderComponent {
  public nameCustomer: string = '';
  public numberProducts: number = 0;

  public cartItems: OrderDetailResponse[] = [];
  public total: number = 0;
  public loadingLogout: boolean = false;

  private subscriptionNumber: Subscription;

  constructor(
    private tokenService: TokenService,
    private headerService: HeaderService,
    private authService: AuthService,
    private router: Router
  ) {

    const info = this.tokenService.getInfoToken();
    this.nameCustomer = info?.name || 'Guest';

    // Escuchar cambios del carrito
    this.subscriptionNumber = this.headerService.getNumberCakes.subscribe({
      next: value => {
        this.numberProducts = value;
        this.loadCart(); // 👈 actualizar carrito en tiempo real

        const info = this.tokenService.getInfoToken();
        this.nameCustomer = info?.name || '';
      }
    });

    // Cargar carrito inicial
    this.headerService.setHeaderNumberCakes();
    this.loadCart();
  }

  // 🔹 Cargar carrito desde localStorage
  private loadCart(): void {
    const data = localStorage.getItem("orderDetails");
    const orderDetails = data ? JSON.parse(data) : [];

    this.cartItems = orderDetails.map((item: any) => ({
      ...item,
      name: item.name ? item.name : 'Pastel #' + item.subId
    }));


    this.total = parseFloat(
      orderDetails.reduce((sum: number, item: any) => sum + item.total, 0).toFixed(2)
    );
  }


  // 🔹 Logout
  public async logout(): Promise<void> {
    const token = this.tokenService.getToken();

    this.loadingLogout = true;

    const cleanExit = () => {
      removeCookie("token", { path: "/" });
      localStorage.removeItem("orderDetails");
      this.loadingLogout = false;
      this.router.navigate(['/auth/signIn']);
    };

    if (token) {
      this.authService.logout(token).subscribe({
        next: () => cleanExit(),
        error: () => cleanExit()
      });
    } else {
      cleanExit();
    }
  }
}
