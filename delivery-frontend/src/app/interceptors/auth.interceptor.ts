import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor } from '@angular/common/http';
import { AuthService } from '../service/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler) {
    const credentials = this.authService.getCredentials();

    if (credentials && request.url.startsWith('http://localhost:8080/')) {
      request = request.clone({
        setHeaders: {
          Authorization: 'Basic ' + credentials,
        },
      });
    }

    return next.handle(request);
  }

}
