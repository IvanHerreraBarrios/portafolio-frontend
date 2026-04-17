import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {TokenService} from "../services/token.service";
import Swal from "sweetalert2";

export const adminGuard: CanActivateFn = () => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  const info = tokenService.getInfoToken();

  if (!info || info.Rol !== 'ADMIN') {
    Swal.fire({
      icon: 'error',
      title: 'Access denied',
      text: 'This section is only for the creator Ivan Herrera'
    });
    router.navigate(['/home/portfolio']);
    return false;
  }

  return true;
};
