import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FeatureModule} from "./feature.module";
import {FeatureComponent} from "./feature.component";

const routes: Routes = [
  {
    path: "home",
    loadChildren: () => import("./home/home.module").then(m => m.HomeModule),
  },
  {
    path: "admin",
    loadChildren: () => import("./admin/admin.module").then(m => m.AdminModule),
  },
  {
    path: "auth",
    loadChildren: () => import("./auth/auth.module").then(m => m.AuthModule),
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
