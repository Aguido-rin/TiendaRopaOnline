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
  productoSeleccionado: Producto | null = null;
  modalCantidad: number = 1;

  toastMensaje: string | null = null;
  private toastTimeout: any;

  constructor(
    private readonly productoService: ProductoService,
    private readonly cartService: CartService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.productoService.getProductos().subscribe(productos => {
      // Selección balanceada para Nova Shop: 4 prendas de Hombre y 4 de Mujer
      const hombre = productos.filter(p => p.genero === 'Hombre');
      const mujer = productos.filter(p => p.genero === 'Mujer');
      const seleccion: Producto[] = [];
      for (let i = 0; i < 4; i++) {
        if (hombre[i * 3] || hombre[i]) seleccion.push(hombre[i * 3] || hombre[i]);
        if (mujer[i * 3] || mujer[i]) seleccion.push(mujer[i * 3] || mujer[i]);
      }
      this.prendasDestacadas = seleccion.length > 0 ? seleccion : productos.slice(0, 8);
    });
  }

  onAddToCart(producto: Producto, event: MouseEvent): void {
    event.stopPropagation();
    this.cartService.addToCart(producto, 1);
    this.mostrarToast(`¡${producto.nombre} agregado a tu bolsa!`);
  }

  onViewDetails(producto: Producto): void {
    this.productoSeleccionado = producto;
    this.modalCantidad = 1;
  }

  cerrarModal(): void {
    this.productoSeleccionado = null;
  }

  agregarDesdeModal(irABolsa: boolean = false): void {
    if (!this.productoSeleccionado) return;
    this.cartService.addToCart(this.productoSeleccionado, this.modalCantidad);
    const nombre = this.productoSeleccionado.nombre;
    this.cerrarModal();
    if (irABolsa) {
      this.router.navigate(['/bolsa']);
    } else {
      this.mostrarToast(`¡${nombre} agregado a tu bolsa!`);
    }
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
