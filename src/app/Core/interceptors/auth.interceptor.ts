import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from "@angular/core";
import { TokenService } from "../services/token.service";
import { catchError, throwError } from "rxjs";
import Swal from 'sweetalert2';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const tokenService = inject(TokenService);
  const token = tokenService.getToken();

  if (token) {
    const authRequest = req.clone({
      setHeaders: {
        Authorization: 'Bearer ' + token
      }
    });

    return next(authRequest).pipe(
      catchError((err: HttpErrorResponse) => {

        if (err.status === 401) {
          // 🔥 invalid session → auto logout
          tokenService.clearToken();

          Swal.fire({
            icon: 'warning',
            title: 'Session expired',
            text: 'Your session is no longer valid'
          });

          window.location.href = '/auth/signIn';
        }

        if (err.status === 403) {
          Swal.fire({
            icon: 'error',
            title: 'Access denied',
            text: 'You do not have permission to access this page'
          });
        }

        return throwError(() => err);
      })
    );
  }

  return next(req);
};
