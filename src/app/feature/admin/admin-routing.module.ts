import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RegisterCakeComponent} from "./pages/register-cake/register-cake.component";
import {UpdateCakeComponent} from "./pages/update-cake/update-cake.component";
import {CakeListComponent} from "./pages/cake-list/cake-list.component";
import {AdminCustomerListComponent} from "./pages/admin-customer-list/admin-customer-list.component";

const routes: Routes = [
  {
    path: 'register-cake',
    component: RegisterCakeComponent
  },
  {
    path: 'update-cake/:id',
    component: UpdateCakeComponent
  },
  {
    path: 'cake-list',
    component: CakeListComponent
  },
  {
    path: 'customers-list',
    component: AdminCustomerListComponent
  },
  {
    path: '',
    redirectTo: 'register-cake',  // ✅ ruta por defecto dentro de /auth
    pathMatch: 'full'
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
