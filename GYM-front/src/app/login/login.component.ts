import { Component } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  errorMessage: string = '';
  showPassword = false;
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.router.navigate([this.authService.homePath()]);
      },
      error: (err) => {
        this.errorMessage = err.status === 401
          ? 'Wrong username or password'
          : 'Cannot reach the server';
      },
    });
  }
}
