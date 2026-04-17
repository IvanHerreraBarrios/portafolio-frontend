import {Component, OnInit} from '@angular/core';
import {CakeResponse} from "../../../../Core/dto/response/CakeResponse";
import {AdminService} from "../../../../Core/services/admin.service";
import Swal from "sweetalert2";
import {HeaderService} from "../../../../Core/services/header.service";
import {OrderDetailRequest} from "../../../../Core/dto/request/OrderDetailRequest";
import {Router} from "@angular/router";

@Component({
    selector: 'app-portfolio',
    templateUrl: './portfolio.component.html',
    styleUrl: './portfolio.component.css',
    standalone: false
})
export class PortfolioComponent implements OnInit{
  private isInitialLoad = true;
  public loadingCakes = true;
  public listOrderDetails: Array<OrderDetailRequest> = [];
  public listCakes: CakeResponse[] = [];
  private refreshIntervalId: any; // 🔹 guardar referencia del intervalo

  constructor(
    private adminService: AdminService,
    private headerService: HeaderService,
    private router: Router   // 👈 agregar
  ) {}

  ngOnInit(): void {
    this.loadCakes();

    // Actualizar cada 5 minutos (300000 ms)
    this.refreshIntervalId = setInterval(() => {
      this.loadCakes();
    }, 300000);

    // Cargar carrito desde localStorage
    const data = localStorage.getItem("orderDetails");
    this.listOrderDetails = data ? JSON.parse(data) : [];
  }

  ngOnDestroy(): void {
    // Limpiar intervalo para evitar memory leaks
    if (this.refreshIntervalId) {
      clearInterval(this.refreshIntervalId);
    }
  }

  private loadCakes(): void {

    // 👇 SOLO mostrar spinner en la primera carga
    if (this.isInitialLoad) {
      this.loadingCakes = true;
    }

    this.adminService.getCakes().subscribe({
      next: (value) => {
        this.listCakes = value;

        this.loadingCakes = false;
        this.isInitialLoad = false; // 👈 ya nunca más spinner
      },
      error: (err) => {
        console.error("Error loading cakes", err);
        this.loadingCakes = false;
        this.isInitialLoad = false;
      }
    });
  }

  // ✅ Saber si el producto está en el carrito
  public isInCart(cake: CakeResponse): boolean {
    return this.listOrderDetails.some(d => d.subId === cake.id);
  }

  // ✅ Agregar al carrito
  public addCakesShoppingCart(cakeNew: CakeResponse): void {
    let added = false;

    for (let i = 0; i < this.listOrderDetails.length && !added; i++) {
      let orderDetail = this.listOrderDetails[i];

      if (orderDetail.subId === cakeNew.id) {
        if ((orderDetail.quantity + 1) > cakeNew.stock) {
          Swal.fire({
            icon: "error",
            title: "Error adding item",
            text: "You cannot add quantities greater than the available stock"
          });
        } else {
          orderDetail.quantity += 1;
          orderDetail.total = parseFloat((orderDetail.total + cakeNew.price).toFixed(2));
        }
        added = true;
      }
    }

    // Si no existe en carrito, se agrega nuevo
    if (!added) {
      this.listOrderDetails.push({
        subId: cakeNew.id,
        quantity: 1,
        total: parseFloat(cakeNew.price.toFixed(2)),
        nameCake: cakeNew.name // 👈 SOLO frontend
      });
    }

    this.updateStorage();
  }

  // ✅ Eliminar del carrito
  public deleteCakeShoppingCart(cakeNew: CakeResponse): void {
    let index = this.listOrderDetails.findIndex(
      detail => detail.subId === cakeNew.id
    );

    if (index === -1) {
      Swal.fire({
        icon: "error",
        title: "Delete error",
        text: "This product is not in your cart"
      });
      return;
    }

    let orderDetail = this.listOrderDetails[index];

    if (orderDetail.quantity === 1) {
      this.listOrderDetails.splice(index, 1);
    } else {
      orderDetail.quantity -= 1;
      orderDetail.total = parseFloat((orderDetail.total - cakeNew.price).toFixed(2));
    }

    this.updateStorage();
  }

  // ✅ Centralizar actualización
  private updateStorage(): void {
    localStorage.setItem("orderDetails", JSON.stringify(this.listOrderDetails));
    this.headerService.setHeaderNumberCakes();
  }

  public get totalCart(): number {
    return this.listOrderDetails.reduce((sum, item) => sum + item.total, 0);
  }

  public getCakeName(subId: number): string {
    const cake = this.listCakes.find(c => c.id === subId);
    return cake ? cake.name : 'Unknown';
  }

  public goToCart(): void {
    this.router.navigate(['/home/shopping-cart']);
  }

}
