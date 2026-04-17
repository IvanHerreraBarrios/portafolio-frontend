import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { RegisterCakeComponent } from './pages/register-cake/register-cake.component';
import { InfoComunComponent } from './components/info-comun/info-comun.component';
import { InfoNumberComponent } from './components/info-number/info-number.component';
import {ReactiveFormsModule} from "@angular/forms";
import { CakeListComponent } from './pages/cake-list/cake-list.component';
import { UpdateCakeComponent } from './pages/update-cake/update-cake.component';
import {HeaderComponent} from "../shared/header/header.component";
import { AdminCustomerListComponent } from './pages/admin-customer-list/admin-customer-list.component';


@NgModule({
  declarations: [
    RegisterCakeComponent,
    InfoComunComponent,
    InfoNumberComponent,
    CakeListComponent,
    UpdateCakeComponent,
    AdminCustomerListComponent
  ],
    imports: [
        CommonModule,
        AdminRoutingModule,
        ReactiveFormsModule,
        HeaderComponent
    ]
})
export class AdminModule { }
