import { Component } from '@angular/core';
import {FormBuilder, Validators, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { Auth, createUserWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import { Router } from '@angular/router';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl:'./register.html',
  styleUrls: ['./register.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class RegisterComponent {
loginGoogle() {
throw new Error('Method not implemented.');
}

  registerForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router,
    private authService: AuthService,
  ) {
    this.registerForm = this.fb.group(
      {
        name: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      },
      {
        validators: this.matchPasswords
      }
    );
  }


  matchPasswords(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { notMatch: true };
  }

  async onRegister() {
    if (this.registerForm.invalid) return;

    const { name, email, password } = this.registerForm.value;

    try {
      await this.authService.registerWithEmail(name, email, password);
      await this.router.navigate(['/login']);
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        this.errorMessage = 'Email already in use';
      } else {
        this.errorMessage = 'Register failed.';
      }
    }
  }

}
