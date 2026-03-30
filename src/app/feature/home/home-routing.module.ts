import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PortfolioComponent} from "./pages/portfolio/portfolio.component";
import {PurchaseHistoryComponent} from "./pages/purchase-history/purchase-history.component";
import {ShoppingCartComponent} from "./pages/shopping-cart/shopping-cart.component";

const routes: Routes = [
  {
    path: 'portfolio',
    component: PortfolioComponent
  },
  {
    path: 'purchase-history',
    component: PurchaseHistoryComponent
  },
  {
    path: 'shopping-cart',
    component: ShoppingCartComponent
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
