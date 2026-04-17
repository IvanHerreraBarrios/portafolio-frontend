import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PortfolioComponent} from "./pages/portfolio/portfolio.component";
import {PurchaseHistoryComponent} from "./pages/purchase-history/purchase-history.component";
import {ShoppingCartComponent} from "./pages/shopping-cart/shopping-cart.component";
import {EditCustomerComponent} from "./pages/edit-customer/edit-customer.component";
import {customerGuard} from "../../Core/guards/customer.guard";
import {authWithoutGuard} from "../../Core/guards/auth-without.guard";

const routes: Routes = [
  {
    path: 'portfolio',
    component: PortfolioComponent,
    canActivate: [customerGuard]
  },
  {
    path: 'purchase-history',
    component: PurchaseHistoryComponent,
    canActivate: [customerGuard]
  },
  {
    path: 'shopping-cart',
    component: ShoppingCartComponent,
    canActivate: [customerGuard]
  },
  {
    path: 'edit-customer',
    component: EditCustomerComponent,
    canActivate: [authWithoutGuard]
  },
  {
    path: '',
    redirectTo: 'portfolio',  // ✅ ruta por defecto dentro de /auth
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
