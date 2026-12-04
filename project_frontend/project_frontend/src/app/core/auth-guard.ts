import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import {map, skipWhile, switchMap, take, timeout, catchError, filter} from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from '../shared/services/auth.service';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate() {
    return this.authService.user$.pipe(
      filter(u => u !== undefined),
      take(1),
      map(user => {
        if (user) return true;
        this.router.navigate(['/login']);
        return false;
      })
    );
  }
}
