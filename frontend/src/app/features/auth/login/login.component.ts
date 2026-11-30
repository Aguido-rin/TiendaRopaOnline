import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  readonly loginForm: FormGroup;
  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    // === FORMULARIO REACTIVO DE LOGIN ===
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  // Ocultar y mostrar contraseña
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Acceso directo a cuentas de prueba
  loginAs(tipo: 'ADMIN' | 'CLIENTE'): void {
    const creds = tipo === 'ADMIN'
      ? { email: 'admin@novashop.pe', password: 'admin' }
      : { email: 'cliente@novashop.pe', password: 'cliente' };
    this.loginForm.patchValue(creds);
    this.onSubmit();
  }

  // === PROCESAR ENVÍO DEL FORMULARIO ===
  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.user?.role?.name === 'ADMIN') {
          this.router.navigate(['/admin-dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Credenciales incorrectas. Verifique su correo y contraseña.';
      }
    });
  }
}
