import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged, authState, setPersistence,
  browserLocalPersistence, updateProfile, createUserWithEmailAndPassword
} from '@angular/fire/auth';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  public user$ = new BehaviorSubject<any | undefined>(undefined);

  constructor() {
    onAuthStateChanged(this.auth, user => {
      console.log('Firebase authState:', user);
      this.user$.next(user ?? null);
    });
  }

  async loginWithEmail(email: string, password: string) {
    const res = await signInWithEmailAndPassword(this.auth, email, password);
    this.user$.next(res.user);
    return res.user;
  }

  async loginWithGoogle() {
    await setPersistence(this.auth, browserLocalPersistence);
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(this.auth, provider);
    this.user$.next(res.user);
    return res.user;
  }

  async logout() {
    await signOut(this.auth);
    this.user$.next(null);
  }

  async registerWithEmail(name: string, email: string, password: string) {
    try {
      const res = await createUserWithEmailAndPassword(this.auth, email, password);
      await updateProfile(res.user, { displayName: name });
      this.user$.next(res.user);
      return res.user;
    } catch (error) {
      throw error;
    }
  }

}
