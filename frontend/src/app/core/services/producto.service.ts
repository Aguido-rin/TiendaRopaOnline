import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Producto } from '../models/producto.model';

const STORAGE_KEY = 'tienda_productos';

const SEED_PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'Casaca Denim Vintage Oversize',
    descripcion: 'Casaca denim de corte oversize confeccionada en 100% algodón peruano. Acabado lavado con efecto desgastado artesanal.',
    precio: 189.90,
    stock: 12,
    imagenUrl: '/img/img1.webp',
    categoria: 'Casacas'
  },
  {
    id: 2,
    nombre: 'Falda Plisada Asimétrica Grunge',
    descripcion: 'Falda de tablas con detalles de hebillas metálicas y corte moderno de alta resistencia.',
    precio: 129.50,
    stock: 8,
    imagenUrl: '/img/img2.webp',
    categoria: 'Faldas'
  },
  {
    id: 3,
    nombre: 'Polo Heavyweight Graphic Boxy',
    descripcion: 'Polo de corte boxy fit de alto gramaje con estampado serigráfico de autor al frente y espalda.',
    precio: 79.00,
    stock: 25,
    imagenUrl: '/img/img3.webp',
    categoria: 'Polos'
  },
  {
    id: 4,
    nombre: 'Corset Estructurado Noir Velvet',
    descripcion: 'Corset de silueta ceñida con varillas reforzadas y ajuste trasero con pasadores de satén.',
    precio: 149.00,
    stock: 4,
    imagenUrl: '/img/img4.webp',
    categoria: 'Corsets'
  },
  {
    id: 5,
    nombre: 'Casaca Bomber Cropped Tech',
    descripcion: 'Casaca estilo bomber en tejido impermeable satinado con bolsillos utilitarios.',
    precio: 199.00,
    stock: 3,
    imagenUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop',
    categoria: 'Casacas'
  },
  {
    id: 6,
    nombre: 'Falda Midi Satinada Esmeralda',
    descripcion: 'Falda midi con caída fluida en tejido sedoso con elástico suave a la cintura.',
    precio: 119.00,
    stock: 10,
    imagenUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=600&auto=format&fit=crop',
    categoria: 'Faldas'
  },
  {
    id: 7,
    nombre: 'Polo Oversize Acid Wash',
    descripcion: 'Polo desgastado con lavado ácido, cuello acanalado reforzado y textura ultra suave.',
    precio: 85.00,
    stock: 15,
    imagenUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    categoria: 'Polos'
  },
  {
    id: 8,
    nombre: 'Corset Jacquard Floral Vintage',
    descripcion: 'Corset en tela jacquard con brocado floral y detalles en encaje fino.',
    precio: 159.00,
    stock: 2,
    imagenUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop',
    categoria: 'Corsets'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [];

  constructor() {
    this.cargarDesdeStorage();
  }

  private cargarDesdeStorage(): void {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        this.productos = JSON.parse(data);
      } catch {
        this.productos = [...SEED_PRODUCTOS];
        this.guardarEnStorage();
      }
    } else {
      this.productos = [...SEED_PRODUCTOS];
      this.guardarEnStorage();
    }
  }

  private guardarEnStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.productos));
  }

  getProductos(): Observable<Producto[]> {
    this.cargarDesdeStorage();
    return of([...this.productos]).pipe(delay(100));
  }

  getProductoById(id: number): Observable<Producto> {
    this.cargarDesdeStorage();
    const prod = this.productos.find(p => p.id === id);
    if (prod) {
      return of({ ...prod });
    }
    return of(this.productos[0]);
  }

  createProducto(producto: Producto): Observable<Producto> {
    this.cargarDesdeStorage();
    const nuevoId = this.productos.length > 0 ? Math.max(...this.productos.map(p => p.id || 0)) + 1 : 1;
    const nuevo: Producto = {
      ...producto,
      id: nuevoId,
      imagenUrl: producto.imagenUrl || '/img/img1.webp'
    };
    this.productos.unshift(nuevo);
    this.guardarEnStorage();
    return of(nuevo).pipe(delay(150));
  }

  createProductoConImagen(formData: FormData): Observable<Producto> {
    const nombre = formData.get('nombre') as string || 'Nueva Prenda';
    const descripcion = formData.get('descripcion') as string || '';
    const precio = parseFloat(formData.get('precio') as string || '0');
    const stock = parseInt(formData.get('stock') as string || '1', 10);
    const categoria = formData.get('categoria') as string || 'General';
    const archivo = formData.get('imagen') as File;

    return new Observable<Producto>(observer => {
      if (archivo && archivo instanceof File && archivo.size > 0) {
        const reader = new FileReader();
        reader.onload = () => {
          const base64Url = reader.result as string;
          this.createProducto({
            nombre,
            descripcion,
            precio,
            stock,
            categoria,
            imagenUrl: base64Url
          }).subscribe(prod => {
            observer.next(prod);
            observer.complete();
          });
        };
        reader.onerror = () => {
          this.createProducto({
            nombre,
            descripcion,
            precio,
            stock,
            categoria,
            imagenUrl: '/img/img1.webp'
          }).subscribe(prod => {
            observer.next(prod);
            observer.complete();
          });
        };
        reader.readAsDataURL(archivo);
      } else {
        this.createProducto({
          nombre,
          descripcion,
          precio,
          stock,
          categoria,
          imagenUrl: '/img/img1.webp'
        }).subscribe(prod => {
          observer.next(prod);
          observer.complete();
        });
      }
    });
  }

  updateProducto(id: number, producto: Producto): Observable<Producto> {
    this.cargarDesdeStorage();
    const index = this.productos.findIndex(p => p.id === id);
    if (index !== -1) {
      this.productos[index] = { ...producto, id };
      this.guardarEnStorage();
      return of(this.productos[index]).pipe(delay(150));
    }
    return of(producto);
  }

  deleteProducto(id: number): Observable<any> {
    this.cargarDesdeStorage();
    this.productos = this.productos.filter(p => p.id !== id);
    this.guardarEnStorage();
    return of({ success: true }).pipe(delay(100));
  }

  restaurarCatalogo(): Observable<Producto[]> {
    this.productos = [...SEED_PRODUCTOS];
    this.guardarEnStorage();
    return of([...this.productos]);
  }
}
