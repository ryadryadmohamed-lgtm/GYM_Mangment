import { Injectable } from '@angular/core';

import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';

import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../service/auth.service';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService, private router: Router) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {

    const credentials = this.authService.getCredentials();

    if (credentials &&
        request.url.startsWith(environment.apiUrl + '/')) {

      request = request.clone({
        setHeaders: {
          Authorization: 'Basic ' + credentials
        }
      });

    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && this.authService.isLoggedIn()) {
          this.authService.logout();
          this.router.navigate(['login']);
        }
        return throwError(() => error);
      })
    );
  }
}
