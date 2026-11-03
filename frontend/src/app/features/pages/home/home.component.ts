import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductoService } from '../../../core/services/producto.service';
import { CartService } from '../../../core/services/cart.service';
import { Producto } from '../../../core/models/producto.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  prendasDestacadas: Producto[] = [];
  toastMensaje: string | null = null;
  private toastTimeout: any;

  constructor(
    private readonly productoService: ProductoService,
    private readonly cartService: CartService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.productoService.getProductos().subscribe(productos => {
      // Tomar una selección variada para la pantalla principal (Hombre, Polos, Jeans, Casacas, Chompas)
      this.prendasDestacadas = productos.slice(0, 8);
    });
  }

  onAddToCart(producto: Producto, event: MouseEvent): void {
    event.stopPropagation();
    this.cartService.addToCart(producto, 1);
    this.mostrarToast(`¡${producto.nombre} agregado a tu bolsa!`);
  }

  onViewDetails(producto: Producto): void {
    this.cartService.addToCart(producto, 1);
    this.router.navigate(['/bolsa']);
  }

  private mostrarToast(mensaje: string): void {
    this.toastMensaje = mensaje;
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.toastMensaje = null;
    }, 3000);
  }
}
