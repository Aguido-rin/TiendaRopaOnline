import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductoService } from '../core/services/producto.service';
import { Producto } from '../core/models/producto.model';

@Component({
  selector: 'app-admin-producto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-producto.component.html',
  styleUrls: ['./admin-producto.component.scss']
})
export class AdminProductoComponent implements OnInit {
  nuevoProducto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0,
    imagenUrl: '',
    categoria: 'Polos',
    genero: 'Hombre'
  };

  archivoSeleccionado: File | null = null;
  imagenPreview: string | ArrayBuffer | null = null;
  mensaje: string = '';

  productos: Producto[] = [];
  modoEdicion: boolean = false;
  productoEnEdicionId?: number;

  constructor(private readonly productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos:', err)
    });
  }

  eliminarProducto(id?: number): void {
    if (!id) return;

    if (confirm('¿Estás seguro de que deseas eliminar este producto del catálogo?')) {
      this.productoService.deleteProducto(id).subscribe({
        next: () => {
          this.mensaje = 'Producto eliminado correctamente.';
          this.cargarProductos();
        },
        error: (err) => {
          console.error(err);
          this.mensaje = 'Error al eliminar el producto.';
        }
      });
    }
  }

  editarProducto(producto: Producto): void {
    this.modoEdicion = true;
    this.productoEnEdicionId = producto.id;
    this.nuevoProducto = { ...producto };
    this.imagenPreview = producto.imagenUrl || null;
    this.archivoSeleccionado = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.productoEnEdicionId = undefined;
    this.limpiarFormulario();
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.archivoSeleccionado = file;
      const reader = new FileReader();
      reader.onload = () => this.imagenPreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (!this.nuevoProducto.nombre || this.nuevoProducto.precio <= 0) {
      this.mensaje = 'Por favor, llena los campos obligatorios correctamente.';
      return;
    }

    if (this.modoEdicion && this.productoEnEdicionId) {
      if (this.imagenPreview) {
        this.nuevoProducto.imagenUrl = this.imagenPreview as string;
      }

      this.productoService.updateProducto(this.productoEnEdicionId, this.nuevoProducto).subscribe({
        next: () => {
          this.mensaje = '¡Producto actualizado con éxito!';
          this.cancelarEdicion();
          this.cargarProductos();
        },
        error: (err) => {
          console.error(err);
          this.mensaje = 'Error al actualizar el producto.';
        }
      });

    } else {
      const formData = new FormData();
      formData.append('nombre', this.nuevoProducto.nombre);
      formData.append('descripcion', this.nuevoProducto.descripcion || '');
      formData.append('precio', this.nuevoProducto.precio.toString());
      formData.append('stock', this.nuevoProducto.stock.toString());
      formData.append('categoria', this.nuevoProducto.categoria || 'General');
      formData.append('genero', this.nuevoProducto.genero || 'Hombre');

      if (this.archivoSeleccionado) {
        formData.append('imagen', this.archivoSeleccionado);
      } else if (this.nuevoProducto.imagenUrl) {
        formData.append('imagenUrl', this.nuevoProducto.imagenUrl);
      }

      this.productoService.createProductoConImagen(formData).subscribe({
        next: () => {
          this.mensaje = '¡Producto registrado con éxito!';
          this.limpiarFormulario();
          this.cargarProductos();
        },
        error: (err) => {
          console.error(err);
          this.mensaje = 'Error al registrar el producto.';
        }
      });
    }
  }

  restaurarCatalogoOriginal(): void {
    if (confirm('¿Restablecer el catálogo completo a los productos oficiales de muestra?')) {
      this.productoService.restaurarCatalogo().subscribe(() => {
        this.mensaje = 'Catálogo restablecido correctamente.';
        this.cargarProductos();
      });
    }
  }

  limpiarFormulario(): void {
    this.nuevoProducto = { nombre: '', descripcion: '', precio: 0, stock: 0, imagenUrl: '', categoria: 'Polos', genero: 'Hombre' };
    this.archivoSeleccionado = null;
    this.imagenPreview = null;
  }
}
