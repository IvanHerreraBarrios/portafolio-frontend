import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../services/token.service";
import Swal from "sweetalert2";

export const authWithoutGuard: CanActivateFn = (route, state) => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  if(!tokenService.getToken()) {
    Swal.fire({
      icon: 'warning',
      title: 'Session required',
      text: 'You must sign in first'
    });
    router.navigate(['/auth/login']);
    return false;
  }
  return true;
};
