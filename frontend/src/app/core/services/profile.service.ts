import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../models/user.model';

const PROFILE_KEY_PREFIX = 'tienda_perfil_';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor(private readonly authService: AuthService) {}

  obtenerDatosUsuario(email: string): Observable<User> {
    const key = `${PROFILE_KEY_PREFIX}${email.toLowerCase()}`;
    const guardado = localStorage.getItem(key);

    if (guardado) {
      try {
        const parsed = JSON.parse(guardado);
        return of(parsed).pipe(delay(50));
      } catch {}
    }

    const namePart = email.split('@')[0];
    const fullName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

    // Perfil inicial por defecto
    const defaultUser: User = {
      id: Date.now(),
      fullName: fullName === 'Admin' ? 'Administrador Nova Shop' : (fullName || 'Cliente Nova Shop'),
      email: email,
      phoneNumber: '+51 987 654 321',
      role: {
        name: email.includes('admin') ? 'ADMIN' : 'CLIENTE'
      },
      direccionesJson: JSON.stringify([
        {
          id: 1,
          tipo: 'ENVIO',
          destinatario: fullName.toUpperCase(),
          calle: 'Av. Larco 450, Dpto 502',
          ubigeo: 'Miraflores (15074)',
          ciudadPais: 'Lima, Perú',
          telefono: '+51 987 654 321',
          predeterminada: true
        }
      ]),
      metodosPagoJson: JSON.stringify({
        tarjetas: [
          {
            id: 1,
            tipo: 'VISA',
            numeroEnmascarado: '•••• •••• •••• 4242',
            nombreTitular: fullName.toUpperCase(),
            expiracion: '12/28',
            predeterminado: true
          }
        ],
        monederos: [
          {
            id: 2,
            tipo: 'YAPE',
            telefonoEnmascarado: '987 ••• 321',
            titular: fullName
          }
        ]
      }),
      wishlistJson: JSON.stringify([
        {
          id: 10,
          nombre: 'Casaca Denim Vintage Oversize',
          descripcion: 'Casaca denim para hombre confeccionada en 100% algodón con lavado artesanal.',
          precio: 189.90,
          stock: 12,
          imagenUrl: 'https://images.pexels.com/photos/2657223/pexels-photo-2657223.jpeg?auto=compress&cs=tinysrgb&w=800',
          categoria: 'Casacas'
        }
      ])
    };

    localStorage.setItem(key, JSON.stringify(defaultUser));
    return of(defaultUser).pipe(delay(50));
  }

  actualizarPerfil(id: number, datosActualizados: any): Observable<User> {
    const email = datosActualizados.email || datosActualizados.correo || 'cliente@novashop.pe';
    const key = `${PROFILE_KEY_PREFIX}${email.toLowerCase()}`;

    let usuarioActual: User = {
      id: id,
      fullName: datosActualizados.nombreCompleto || datosActualizados.fullName || 'Usuario',
      email: email,
      phoneNumber: datosActualizados.telefono || datosActualizados.phoneNumber || ''
    };

    const guardado = localStorage.getItem(key);
    if (guardado) {
      try {
        usuarioActual = { ...JSON.parse(guardado), ...usuarioActual };
      } catch {}
    }

    if (datosActualizados.direccionesJson !== undefined) {
      usuarioActual.direccionesJson = datosActualizados.direccionesJson;
    }
    if (datosActualizados.metodosPagoJson !== undefined) {
      usuarioActual.metodosPagoJson = datosActualizados.metodosPagoJson;
    }
    if (datosActualizados.wishlistJson !== undefined) {
      usuarioActual.wishlistJson = datosActualizados.wishlistJson;
    }

    localStorage.setItem(key, JSON.stringify(usuarioActual));

    return of(usuarioActual).pipe(
      delay(50),
      tap(u => {
        this.authService.updateCurrentUserSubject(u);
      })
    );
  }
}
