import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RegisterCakeComponent} from "./pages/register-cake/register-cake.component";

const routes: Routes = [
  {
    path: 'register-cake',
    component: RegisterCakeComponent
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
