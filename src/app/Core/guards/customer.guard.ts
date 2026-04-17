import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../services/token.service";
import Swal from "sweetalert2";


export const customerGuard: CanActivateFn = () => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  const info = tokenService.getInfoToken();

  if (!info || info.Rol !== 'CUSTOMER') {
    Swal.fire({
      icon: 'error',
      title: 'Restricted access',
      text: 'This section is for customers only'
    });
    router.navigate(['/admin/register-cake']);
    return false;
  }

  return true;
};
