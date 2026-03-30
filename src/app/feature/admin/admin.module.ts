import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { RegisterCakeComponent } from './pages/register-cake/register-cake.component';
import { InfoComunComponent } from './components/info-comun/info-comun.component';
import { InfoNumberComponent } from './components/info-number/info-number.component';


@NgModule({
  declarations: [
    RegisterCakeComponent,
    InfoComunComponent,
    InfoNumberComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
