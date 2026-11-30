import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService, CartItem } from '../../../core/services/cart.service';
import { PedidoService } from '../../../core/services/pedido.service';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-bolsa',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './bolsa.component.html',
  styleUrls: ['./bolsa.component.scss']
})
export class BolsaComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;
  loading: boolean = false;
  compraCompletada: boolean = false;
  pedidoGeneradoId: number | null = null;

  usuarioLogueado: any = null;

  constructor(
    private readonly cartService: CartService,
    private readonly pedidoService: PedidoService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice();
    });

    this.authService.currentUser$.subscribe(user => {
      this.usuarioLogueado = user;
    });
  }

  incrementQuantity(item: CartItem): void {
    if (item.producto.id) {
      this.cartService.updateQuantity(item.producto.id, item.cantidad + 1);
    }
  }

  decrementQuantity(item: CartItem): void {
    if (item.producto.id && item.cantidad > 1) {
      this.cartService.updateQuantity(item.producto.id, item.cantidad - 1);
    }
  }

  removeItem(item: CartItem): void {
    if (item.producto.id) {
      this.cartService.removeFromCart(item.producto.id);
    }
  }

  vaciarBolsa(): void {
    if (confirm('¿Deseas vaciar todos los artículos de la bolsa?')) {
      this.cartService.clearCart();
    }
  }

  // Procesar compra visual simulada en JavaScript
  onPayOrder(): void {
    if (this.cartItems.length === 0) {
      return;
    }

    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.loading = true;

    const nombreFinal = this.usuarioLogueado?.fullName || this.usuarioLogueado?.nombre || 'Cliente Nova Shop';
    const emailFinal = this.usuarioLogueado?.email || 'cliente@novashop.pe';

    const itemsValidos = this.cartItems.filter(item => item.producto.id != null);

    const requests = itemsValidos.map(item => {
      return this.pedidoService.crearPedido({
        clienteNombre: nombreFinal,
        clienteEmail: emailFinal,
        productoId: item.producto.id!,
        cantidad: item.cantidad
      });
    });

    forkJoin(requests).subscribe({
      next: (pedidosCreados: any[]) => {
        this.loading = false;
        this.compraCompletada = true;
        this.pedidoGeneradoId = pedidosCreados[0]?.id || Math.floor(1000 + Math.random() * 9000);
        this.cartService.clearCart();
      },
      error: () => {
        this.loading = false;
        alert('Hubo un error al procesar el pedido.');
      }
    });
  }

  irAPedidos(): void {
    this.router.navigate(['/perfil/pedidos']);
  }
}
