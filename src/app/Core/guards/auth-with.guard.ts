import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../services/token.service";
import Swal from "sweetalert2";

export const authWithGuard: CanActivateFn = (route, state) => {

  const tokenService = inject(TokenService);
  const router = inject(Router);

  if(tokenService.getToken()) {
    Swal.fire({
      icon: 'info',
      title: 'You are already authenticated',
      text: 'You do not need to sign in again'
    });
    router.navigate(['/home/portfolio']);
    return false;
  }
  return true;
};
