import { Routes } from '@angular/router';
import {AppComponent} from "./app.component";

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import("./feature/feature.module").then((m) => m.FeatureModule)
  }
];
