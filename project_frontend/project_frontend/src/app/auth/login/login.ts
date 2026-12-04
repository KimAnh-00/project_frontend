import { Component } from '@angular/core';
import {FormGroup, FormControl, Validators, ReactiveFormsModule} from '@angular/forms';
import {AuthService} from '../../shared/services/auth.service';
import {NgClass} from '@angular/common';
import {Router} from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  imports: [
    ReactiveFormsModule,
    NgClass
  ],
  styleUrls: ['./login.css']
})
export class LoginComponent {
  frmLogin = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private authService: AuthService, private router: Router) {}

  loginGoogle() {
    this.authService.loginWithGoogle()
      .then(user => {
        console.log('Google user:', user);
        this.router.navigate(['/home']);
      })
      .catch(err => console.error('Google login failed:', err));
  }

  submitLogin() {
    if (!this.frmLogin.valid) {
      this.frmLogin.markAllAsTouched();
      return;
    }

    const { email, password } = this.frmLogin.value;
    this.authService.loginWithEmail(email!, password!)
      .then(user => {
        console.log('Logged in:', user);
        this.router.navigate(['/home']);
      })
      .catch(err => console.error('login failed:', err));
  }

  
}
