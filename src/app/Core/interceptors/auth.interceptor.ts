import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {inject} from "@angular/core";
import {TokenService} from "../services/token.service";
import {catchError, throwError} from "rxjs";
import Swal from 'sweetalert2';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let headers;
  const tokenService = inject(TokenService);

  let token = tokenService.getToken();

  if(token){
    headers = {
      'Authorization': 'Bearer ' + token,
    }

    let authrequest = req.clone({
      setHeaders: {
        ...headers
      }
    });

    console.log("En Interceptor",authrequest);
    return next(authrequest).pipe(
      catchError((err: HttpErrorResponse) => {
        if(err.status === 403){
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'No tienes permisos para acceder a ésta página.'
          })
        }
        return throwError(() => err);
      })
    )

  }
  return next(req)
};
