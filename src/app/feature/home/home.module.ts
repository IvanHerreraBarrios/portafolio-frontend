import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HeaderNavComponent } from './components/header-nav/header-nav.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { ShoppingCartComponent } from './pages/shopping-cart/shopping-cart.component';
import { PurchaseHistoryComponent } from './pages/purchase-history/purchase-history.component';
import {HeaderComponent} from "../shared/header/header.component";
import { EditCustomerComponent } from './pages/edit-customer/edit-customer.component';
import {ReactiveFormsModule} from "@angular/forms";
import {CustomerFormComponent} from "../shared/customer-form/customer-form.component";


@NgModule({
  declarations: [
    HeaderNavComponent,
    PortfolioComponent,
    ShoppingCartComponent,
    PurchaseHistoryComponent,

  ],
    imports: [
        CommonModule,
        HomeRoutingModule,
        HeaderComponent,
        ReactiveFormsModule,
        CustomerFormComponent,
      EditCustomerComponent,
    ]
})
export class HomeModule { }
