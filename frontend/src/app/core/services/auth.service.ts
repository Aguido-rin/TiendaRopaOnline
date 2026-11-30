import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../models/user.model';

const TOKEN_KEY = 'token';
const USER_KEY = 'auth_user';
const REGISTERED_USERS_KEY = 'tienda_registered_users';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserSubject = new BehaviorSubject<User | null>(null);
  public readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.checkLocalStorageSession();
  }

  // Simulación de inicio de sesión gestionado con JS y localStorage
  login(credentials: { email: string; password?: string }): Observable<any> {
    const email = (credentials.email || '').trim().toLowerCase();
    const isAdmin = email.includes('admin') || email === 'admin@novashop.pe' || email === 'admin@tienda.com';

    let registeredUsers: any[] = [];
    try {
      registeredUsers = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
    } catch {
      registeredUsers = [];
    }

    const found = registeredUsers.find(u => u.email.toLowerCase() === email);

    const namePart = email.split('@')[0];
    const defaultName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    const fullName = found?.fullName || (isAdmin ? 'Administrador Nova Shop' : defaultName);

    const user: User = {
      id: found?.id || (isAdmin ? 1 : 2),
      email: email,
      fullName: fullName,
      phoneNumber: found?.phoneNumber || '+51 987 654 321',
      role: {
        id: isAdmin ? 1 : 2,
        name: isAdmin ? 'ADMIN' : 'CLIENTE'
      },
      direccionesJson: found?.direccionesJson || '',
      metodosPagoJson: found?.metodosPagoJson || '',
      wishlistJson: found?.wishlistJson || ''
    };

    const mockToken = `mock-token-${isAdmin ? 'admin' : 'cliente'}-${Date.now()}`;

    return of({ token: mockToken, user }).pipe(
      delay(200),
      tap(res => {
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        this.currentUserSubject.next(res.user);
      })
    );
  }

  // Registro de nuevo usuario en el frontend
  register(userData: any): Observable<any> {
    let registeredUsers: any[] = [];
    try {
      registeredUsers = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
    } catch {
      registeredUsers = [];
    }

    const newUser: User = {
      id: Date.now(),
      fullName: userData.fullName || 'Nuevo Usuario',
      email: userData.email,
      phoneNumber: userData.phoneNumber || userData.telefono || '+51 900 000 000',
      role: { id: 2, name: 'CLIENTE' }
    };

    registeredUsers.push(newUser);
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));

    // Auto loguear al usuario registrado
    return of({ success: true, user: newUser }).pipe(
      delay(200),
      tap(() => {
        const mockToken = `mock-token-cliente-${Date.now()}`;
        localStorage.setItem(TOKEN_KEY, mockToken);
        localStorage.setItem(USER_KEY, JSON.stringify(newUser));
        this.currentUserSubject.next(newUser);
      })
    );
  }

  // Inicio rápido para pruebas de pantallas
  quickLogin(tipo: 'ADMIN' | 'CLIENTE'): void {
    if (tipo === 'ADMIN') {
      this.login({ email: 'admin@novashop.pe', password: 'admin' }).subscribe();
    } else {
      this.login({ email: 'cliente@novashop.pe', password: 'cliente' }).subscribe();
    }
  }

  // Cerrar la sesión del usuario
  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSubject.next(null);
  }

  // Actualizar el estado del usuario actual en sesión y storage
  updateCurrentUserSubject(user: User): void {
    this.currentUserSubject.next(user);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.getValue() !== null || this.getToken() !== null;
  }

  isCurrentUserAdmin(): boolean {
    const user = this.currentUserSubject.getValue();
    const roleName = user?.role?.name?.toUpperCase();
    return roleName === 'ADMIN' || roleName === 'ROLE_ADMIN';
  }

  private checkLocalStorageSession(): void {
    const token = this.getToken();
    const savedUser = localStorage.getItem(USER_KEY);
    if (token && savedUser) {
      try {
        const user = JSON.parse(savedUser);
        this.currentUserSubject.next(user);
      } catch {
        this.logout();
      }
    } else if (token) {
      // Fallback si solo había token
      const isAdmin = token.includes('admin');
      const fallbackUser: User = {
        id: isAdmin ? 1 : 2,
        email: isAdmin ? 'admin@novashop.pe' : 'cliente@novashop.pe',
        fullName: isAdmin ? 'Administrador Nova Shop' : 'Cliente Nova Shop',
        role: { name: isAdmin ? 'ADMIN' : 'CLIENTE' }
      };
      this.currentUserSubject.next(fallbackUser);
      localStorage.setItem(USER_KEY, JSON.stringify(fallbackUser));
    }
  }
}
