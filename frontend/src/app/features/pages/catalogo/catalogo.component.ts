import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../core/services/producto.service';
import { CartService } from '../../../core/services/cart.service';
import { Producto } from '../../../core/models/producto.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss']
})
export class CatalogoComponent implements OnInit {
  todosLosProductos: Producto[] = [];
  productos: Producto[] = [];
  loading: boolean = true;
  errorMessage: string = '';

  // Filtros interactivos en JS
  categoriasDisponibles: string[] = ['Todas', 'Casacas', 'Faldas', 'Polos', 'Corsets'];
  categoriaSeleccionada: string = 'Todas';
  criterioOrden: string = 'relevancia';
  terminoBusqueda: string = '';
  
  // Notificación flotante rápida de agregado
  toastMensaje: string | null = null;
  private toastTimeout: any;

  constructor(
    private readonly productoService: ProductoService,
    private readonly cartService: CartService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Escuchar parámetros de URL para filtrar automáticamente (ej. desde Navbar o Home)
    this.route.queryParams.subscribe(params => {
      if (params['categoria']) {
        const cat = params['categoria'];
        const match = this.categoriasDisponibles.find(c => c.toLowerCase() === cat.toLowerCase());
        this.categoriaSeleccionada = match || 'Todas';
      }
      if (params['q']) {
        this.terminoBusqueda = params['q'];
      }
      this.cargarProductos();
    });
  }

  cargarProductos(): void {
    this.loading = true;
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.todosLosProductos = data;
        this.aplicarFiltrosYOrden();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Hubo un error al cargar las prendas del catálogo.';
        this.loading = false;
      }
    });
  }

  // Filtrado y ordenamiento 100% gestionado en JavaScript en el cliente
  seleccionarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    this.aplicarFiltrosYOrden();
  }

  cambiarOrden(orden: string): void {
    this.criterioOrden = orden;
    this.aplicarFiltrosYOrden();
  }

  onSearchChange(): void {
    this.aplicarFiltrosYOrden();
  }

  limpiarFiltros(): void {
    this.categoriaSeleccionada = 'Todas';
    this.terminoBusqueda = '';
    this.criterioOrden = 'relevancia';
    this.aplicarFiltrosYOrden();
  }

  aplicarFiltrosYOrden(): void {
    let resultado = [...this.todosLosProductos];

    // 1. Filtrar por Categoría
    if (this.categoriaSeleccionada !== 'Todas') {
      resultado = resultado.filter(p => 
        (p.categoria || '').toLowerCase() === this.categoriaSeleccionada.toLowerCase()
      );
    }

    // 2. Filtrar por término de búsqueda
    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.trim().toLowerCase();
      resultado = resultado.filter(p => 
        p.nombre.toLowerCase().includes(q) || 
        (p.descripcion && p.descripcion.toLowerCase().includes(q))
      );
    }

    // 3. Ordenamiento
    if (this.criterioOrden === 'precio-asc') {
      resultado.sort((a, b) => a.precio - b.precio);
    } else if (this.criterioOrden === 'precio-desc') {
      resultado.sort((a, b) => b.precio - a.precio);
    } else if (this.criterioOrden === 'nombre') {
      resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    this.productos = resultado;
  }

  // Agregar directamente a la bolsa de compras con feedback visual
  onAddToCart(producto: Producto, event: MouseEvent): void {
    event.stopPropagation();
    this.cartService.addToCart(producto, 1);
    this.mostrarToast(`¡${producto.nombre} agregado a tu bolsa!`);
  }

  // Visualizar detalles: agregamos y llevamos a la bolsa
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
