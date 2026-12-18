import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (this.username === '' || this.password === '') {
      this.message = 'Enter a username and password.';
      return;
    }

    this.authService.login(this.username, this.password);

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.authService.setRole(user.role);
        this.router.navigate(['order']);
      },
      error: () => {
        this.authService.logout();
        this.message = 'Wrong username or password.';
      },
    });
  }

}
