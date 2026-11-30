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

  // Filtros de Categorías correspondientes solicitados
  categoriasDisponibles: string[] = [
    'Todas',
    'Polos',
    'Jeans',
    'Chaquetas',
    'Casacas',
    'Chompas',
    'Shorts',
    'Pantalones',
    'Faldas'
  ];
  categoriaSeleccionada: string = 'Todas';

  // Filtro por Género / Colección
  generosDisponibles: string[] = ['Todos', 'Hombre', 'Mujer'];
  generoSeleccionado: string = 'Todos';

  criterioOrden: string = 'relevancia';
  terminoBusqueda: string = '';

  // Modal de vista rápida de prenda
  productoSeleccionado: Producto | null = null;
  modalCantidad: number = 1;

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
      } else {
        this.categoriaSeleccionada = 'Todas';
      }

      if (params['genero']) {
        const gen = params['genero'];
        const match = this.generosDisponibles.find(g => g.toLowerCase() === gen.toLowerCase());
        this.generoSeleccionado = match || 'Todos';
      } else {
        this.generoSeleccionado = 'Todos';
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

  // Filtrado y ordenamiento interactivo
  seleccionarCategoria(cat: string): void {
    this.categoriaSeleccionada = cat;
    this.aplicarFiltrosYOrden();
  }

  seleccionarGenero(gen: string): void {
    this.generoSeleccionado = gen;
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
    this.generoSeleccionado = 'Todos';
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

    // 2. Filtrar por Género / Colección
    if (this.generoSeleccionado !== 'Todos') {
      resultado = resultado.filter(p =>
        (p.genero || '').toLowerCase() === this.generoSeleccionado.toLowerCase() ||
        (p.genero || '').toLowerCase() === 'unisex'
      );
    }

    // 3. Filtrar por término de búsqueda
    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.trim().toLowerCase();
      resultado = resultado.filter(p =>
        p.nombre.toLowerCase().includes(q) ||
        (p.categoria && p.categoria.toLowerCase().includes(q)) ||
        (p.genero && p.genero.toLowerCase().includes(q)) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(q))
      );
    }

    // 4. Criterio de Orden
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
