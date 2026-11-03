import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Producto } from '../models/producto.model';

const STORAGE_KEY = 'tienda_ropa_productos_v4';

const SEED_PRODUCTOS: Producto[] = [
  // --- CASACAS ---
  {
    id: 1,
    nombre: 'Casaca Denim Vintage Oversize',
    descripcion: 'Casaca denim de corte oversize confeccionada en 100% algodón. Acabado lavado con efecto desgastado artesanal para un look urbano.',
    precio: 189.90,
    stock: 12,
    imagenUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
    categoria: 'Casacas',
    genero: 'Hombre'
  },
  {
    id: 2,
    nombre: 'Casaca Bomber Cropped Tech',
    descripcion: 'Casaca bomber en tejido impermeable satinado con bolsillos utilitarios y cremallera frontal reforzada.',
    precio: 199.00,
    stock: 8,
    imagenUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    categoria: 'Casacas',
    genero: 'Hombre'
  },
  {
    id: 3,
    nombre: 'Casaca Puffer Acolchada Térmica',
    descripcion: 'Casaca puffer acolchada de alta retención térmica con cuello alto y cierre hermético para invierno.',
    precio: 229.00,
    stock: 6,
    imagenUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop',
    categoria: 'Casacas',
    genero: 'Unisex'
  },

  // --- POLOS ---
  {
    id: 4,
    nombre: 'Polo Heavyweight Graphic Boxy',
    descripcion: 'Polo de corte boxy fit de alto gramaje con estampado serigráfico contemporáneo al frente y espalda.',
    precio: 79.00,
    stock: 25,
    imagenUrl: '/img/img3.webp',
    categoria: 'Polos',
    genero: 'Hombre'
  },
  {
    id: 5,
    nombre: 'Polo Regular Fit Algodón Pima Blanco',
    descripcion: 'Polo clásico blanco en 100% algodón pima de textura suave, cuello acanalado reforzado y calce impecable.',
    precio: 69.90,
    stock: 20,
    imagenUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    categoria: 'Polos',
    genero: 'Hombre'
  },
  {
    id: 6,
    nombre: 'Polo Negro Streetwear Minimal',
    descripcion: 'Polo básico negro de corte regular fit en algodón peinado transpirable, ideal para el día a día.',
    precio: 75.00,
    stock: 18,
    imagenUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop',
    categoria: 'Polos',
    genero: 'Mujer'
  },
  {
    id: 7,
    nombre: 'Polo Oversize Acid Wash Gris',
    descripcion: 'Polo desgastado con lavado ácido vintage en gris carbón, tacto ultra suave y caída relajada.',
    precio: 85.00,
    stock: 15,
    imagenUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    categoria: 'Polos',
    genero: 'Unisex'
  },
  {
    id: 8,
    nombre: 'Polo Casual Soft Fit Mujer',
    descripcion: 'Polo femenino de algodón de tacto sedoso con corte regular estilizado y cuello redondo.',
    precio: 65.00,
    stock: 15,
    imagenUrl: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=800&auto=format&fit=crop',
    categoria: 'Polos',
    genero: 'Mujer'
  },

  // --- JEANS (JEANES) ---
  {
    id: 9,
    nombre: 'Jeans Slim Fit Denim Azul Clásico',
    descripcion: 'Jeans de mezclilla de corte slim fit con 2% de elastano para máxima movilidad y confort en cualquier ocasión.',
    precio: 149.00,
    stock: 16,
    imagenUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    categoria: 'Jeans',
    genero: 'Hombre'
  },
  {
    id: 10,
    nombre: 'Jeans Straight Leg Ripped Vintage',
    descripcion: 'Jeans de pierna recta con roturas sutiles y lavado claro vintage para un estilo desenfadado.',
    precio: 159.00,
    stock: 10,
    imagenUrl: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=800&auto=format&fit=crop',
    categoria: 'Jeans',
    genero: 'Hombre'
  },
  {
    id: 11,
    nombre: 'Jeans Mom Fit Tiro Alto',
    descripcion: 'Jeans de tiro alto con pierna cónica holgada y bolsillos funcionales en denim resistente.',
    precio: 145.00,
    stock: 12,
    imagenUrl: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=800&auto=format&fit=crop',
    categoria: 'Jeans',
    genero: 'Mujer'
  },

  // --- CHAQUETAS ---
  {
    id: 12,
    nombre: 'Chaqueta Biker de Cuero Básico',
    descripcion: 'Chaqueta estilo biker motera con solapas clásicas, cierres asimétricos metálicos y forro satinado.',
    precio: 249.00,
    stock: 7,
    imagenUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chaquetas',
    genero: 'Hombre'
  },
  {
    id: 13,
    nombre: 'Chaqueta Blazer Formal Estructurada',
    descripcion: 'Blazer versátil semi-formal con corte contemporáneo y solapas finas, ideal para oficina o eventos.',
    precio: 219.00,
    stock: 8,
    imagenUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chaquetas',
    genero: 'Hombre'
  },
  {
    id: 14,
    nombre: 'Chaqueta Parka Cortavientos Urban',
    descripcion: 'Chaqueta técnica ligera e impermeable con capucha regulable y bolsillos termosellados.',
    precio: 179.00,
    stock: 9,
    imagenUrl: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chaquetas',
    genero: 'Unisex'
  },

  // --- CHOMPAS ---
  {
    id: 15,
    nombre: 'Chompa Tejida Cuello Redondo Beige',
    descripcion: 'Chompa de tejido punto fino con acabado acanalado en puños y pretina, abrigadora y suave al tacto.',
    precio: 139.00,
    stock: 11,
    imagenUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chompas',
    genero: 'Hombre'
  },
  {
    id: 16,
    nombre: 'Chompa Cardigan de Punto Grueso',
    descripcion: 'Cardigan de lana de punto trenzado con botones frontales imitación carey y bolsillos laterales.',
    precio: 169.00,
    stock: 8,
    imagenUrl: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chompas',
    genero: 'Hombre'
  },
  {
    id: 17,
    nombre: 'Polerón Hoodie Streetwear Oversize',
    descripcion: 'Chompa con capucha en felpa perchada gruesa con bolsillo canguro frontal y cordón al tono.',
    precio: 129.00,
    stock: 14,
    imagenUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chompas',
    genero: 'Unisex'
  },

  // --- SHORTS ---
  {
    id: 18,
    nombre: 'Shorts Denim Clásicos Raw Hem',
    descripcion: 'Bermuda vaquera con lavado vintage, 5 bolsillos funcionales y dobladillo deshilachado moderno.',
    precio: 89.90,
    stock: 13,
    imagenUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop',
    categoria: 'Shorts',
    genero: 'Hombre'
  },
  {
    id: 19,
    nombre: 'Shorts Bermuda Chino de Algodón',
    descripcion: 'Shorts tipo bermuda chino en gabardina de algodón, fresco, cómodo y versátil para el verano.',
    precio: 95.00,
    stock: 15,
    imagenUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=800&auto=format&fit=crop',
    categoria: 'Shorts',
    genero: 'Hombre'
  },
  {
    id: 20,
    nombre: 'Shorts de Lino Ligero Veraniego',
    descripcion: 'Short de tela mezcla lino con cordón elástico en cintura, máxima frescura para el calor.',
    precio: 85.00,
    stock: 10,
    imagenUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=800&auto=format&fit=crop',
    categoria: 'Shorts',
    genero: 'Unisex'
  },

  // --- PANTALONES ---
  {
    id: 21,
    nombre: 'Pantalón Chino Slim Fit Khaki',
    descripcion: 'Pantalón chino confeccionado en sarga de algodón elástico, corte entallado y elegante para diario.',
    precio: 139.00,
    stock: 14,
    imagenUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },
  {
    id: 22,
    nombre: 'Pantalón Cargo Táctico Multi-Bolsillos',
    descripcion: 'Pantalón cargo de alta resistencia con 6 bolsillos utilitarios y ajuste elástico en tobillos.',
    precio: 149.00,
    stock: 11,
    imagenUrl: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },
  {
    id: 23,
    nombre: 'Pantalón Sastrero Plisado Moderno',
    descripcion: 'Pantalón formal relajado con pinzas delanteras y tejido de caída limpia contemporánea.',
    precio: 159.00,
    stock: 8,
    imagenUrl: 'https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=800&auto=format&fit=crop',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },

  // --- FALDAS ---
  {
    id: 24,
    nombre: 'Falda Plisada Asimétrica Grunge',
    descripcion: 'Falda de tablas con detalles de hebillas metálicas y corte moderno de alta resistencia.',
    precio: 129.50,
    stock: 8,
    imagenUrl: '/img/img2.webp',
    categoria: 'Faldas',
    genero: 'Mujer'
  },
  {
    id: 25,
    nombre: 'Falda Midi Satinada Esmeralda',
    descripcion: 'Falda midi con caída fluida en tejido sedoso con elástico suave a la cintura.',
    precio: 119.00,
    stock: 10,
    imagenUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop',
    categoria: 'Faldas',
    genero: 'Mujer'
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
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length >= 20) {
          this.productos = parsed;
        } else {
          // Migrar o actualizar con el nuevo catálogo completo
          this.productos = [...SEED_PRODUCTOS];
          this.guardarEnStorage();
        }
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
      imagenUrl: producto.imagenUrl || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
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
    const genero = formData.get('genero') as string || 'Hombre';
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
            genero,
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
            genero,
            imagenUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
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
          genero,
          imagenUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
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
