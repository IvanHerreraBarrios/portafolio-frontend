import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FeatureModule} from "./feature.module";
import {FeatureComponent} from "./feature.component";
import {authWithGuard} from "../Core/guards/auth-with.guard";
import {authWithoutGuard} from "../Core/guards/auth-without.guard";
import {adminGuard} from "../Core/guards/admin.guard";
import {customerGuard} from "../Core/guards/customer.guard";

const routes: Routes = [
  {
    path: "home",
    loadChildren: () => import("./home/home.module").then(m => m.HomeModule),
    canActivate: [authWithoutGuard],
  },
  {
    path: "admin",
    loadChildren: () => import("./admin/admin.module").then(m => m.AdminModule),
    canActivate: [authWithoutGuard, adminGuard]
  },
  {
    path: "auth",
    loadChildren: () => import("./auth/auth.module").then(m => m.AuthModule),
    canActivate: [authWithGuard]
  },
  {
    path: '**',          // ruta comodín para cualquier otra URL no definida
    redirectTo: 'auth',  // o 'auth', evita errores 404
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeatureRoutingModule { }
