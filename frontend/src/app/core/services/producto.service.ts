import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Producto } from '../models/producto.model';

const STORAGE_KEY = 'nova_shop_productos_v6';

const SEED_PRODUCTOS: Producto[] = [
  // =========================================================
  // COLECCIÓN HOMBRE (20 PRENDAS - IMÁGENES EXCLUSIVAS HOMBRE)
  // =========================================================

  // --- POLOS HOMBRE (3) ---
  {
    id: 1,
    nombre: 'Polo Clásico Algodón Pima Blanco',
    descripcion: 'Polo clásico blanco para hombre en 100% algodón pima de textura suave, cuello reforzado y calce regular impecable.',
    precio: 69.90,
    stock: 20,
    imagenUrl: 'https://images.pexels.com/photos/16897354/pexels-photo-16897354.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Polos',
    genero: 'Hombre'
  },
  {
    id: 2,
    nombre: 'Polo Minimalista Negro Essential',
    descripcion: 'Polo básico negro de corte regular fit en algodón peinado transpirable, ideal para uso diario y layering urbano.',
    precio: 75.00,
    stock: 22,
    imagenUrl: 'https://images.pexels.com/photos/4791780/pexels-photo-4791780.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Polos',
    genero: 'Hombre'
  },
  {
    id: 3,
    nombre: 'Polo Piqué Manga Corta Negro',
    descripcion: 'Polo camisero en tejido piqué de algodón con cuello estructurado y botones frontales para un estilo casual elegante.',
    precio: 89.00,
    stock: 16,
    imagenUrl: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Polos',
    genero: 'Hombre'
  },

  // --- JEANS HOMBRE (3) ---
  {
    id: 4,
    nombre: 'Jeans Slim Fit Denim Azul Clásico',
    descripcion: 'Jeans de mezclilla azul clásico para hombre con 2% de elastano para máxima movilidad y confort durante todo el día.',
    precio: 149.00,
    stock: 16,
    imagenUrl: 'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Hombre'
  },
  {
    id: 5,
    nombre: 'Jeans Ripped Streetwear Vintage',
    descripcion: 'Jeans masculinos de corte recto con roturas sutiles y lavado vintage para un estilo urbano desenfadado.',
    precio: 159.00,
    stock: 12,
    imagenUrl: 'https://images.pexels.com/photos/6311652/pexels-photo-6311652.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Hombre'
  },
  {
    id: 6,
    nombre: 'Jeans Urban Desgastados Azul',
    descripcion: 'Denim masculino resistente con efecto desgastado frontal, cinco bolsillos funcionales y calce contemporáneo.',
    precio: 165.00,
    stock: 10,
    imagenUrl: 'https://images.pexels.com/photos/18044733/pexels-photo-18044733.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Hombre'
  },

  // --- CHAQUETAS HOMBRE (3) ---
  {
    id: 7,
    nombre: 'Chaqueta Biker de Cuero Urbana',
    descripcion: 'Chaqueta estilo motera para hombre con solapas clásicas, cierres metálicos reforzados y forro interno satinado.',
    precio: 249.00,
    stock: 8,
    imagenUrl: 'https://images.pexels.com/photos/20114653/pexels-photo-20114653.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chaquetas',
    genero: 'Hombre'
  },
  {
    id: 8,
    nombre: 'Chaqueta Cuero Nocturna Slim',
    descripcion: 'Chaqueta de cuero negra de silueta entallada para hombre con bolsillos con cierre y cuello mandarín.',
    precio: 259.00,
    stock: 7,
    imagenUrl: 'https://images.pexels.com/photos/19349880/pexels-photo-19349880.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chaquetas',
    genero: 'Hombre'
  },
  {
    id: 9,
    nombre: 'Chaqueta Blazer Formal Estructurada',
    descripcion: 'Blazer masculino versátil semi-formal con corte contemporáneo y solapas finas, ideal para oficina o eventos.',
    precio: 219.00,
    stock: 9,
    imagenUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chaquetas',
    genero: 'Hombre'
  },

  // --- CASACAS HOMBRE (3) ---
  {
    id: 10,
    nombre: 'Casaca Denim Vintage Oversize',
    descripcion: 'Casaca denim para hombre confeccionada en 100% algodón con lavado artesanal y botones metálicos frontales.',
    precio: 189.90,
    stock: 12,
    imagenUrl: 'https://images.pexels.com/photos/2657223/pexels-photo-2657223.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Casacas',
    genero: 'Hombre'
  },
  {
    id: 11,
    nombre: 'Casaca Denim Studio Clásica',
    descripcion: 'Casaca jean de corte regular con costuras en contraste, doble bolsillo en pecho y acabado suave.',
    precio: 195.00,
    stock: 11,
    imagenUrl: 'https://images.pexels.com/photos/6764516/pexels-photo-6764516.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Casacas',
    genero: 'Hombre'
  },
  {
    id: 12,
    nombre: 'Casaca Bomber Cropped Tech',
    descripcion: 'Casaca bomber masculina en tejido impermeable satinado con bolsillos utilitarios y cremallera reforzada.',
    precio: 199.00,
    stock: 8,
    imagenUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    categoria: 'Casacas',
    genero: 'Hombre'
  },

  // --- CHOMPAS HOMBRE (3) ---
  {
    id: 13,
    nombre: 'Chompa Half-Zip Cable Knit Azul',
    descripcion: 'Chompa tejida de trenzas gruesas con cierre metálico al cuello y detalle en cuero para máximo abrigo.',
    precio: 159.00,
    stock: 9,
    imagenUrl: '/uploads/1784149850564_2033287909702_2.jpg',
    categoria: 'Chompas',
    genero: 'Hombre'
  },
  {
    id: 14,
    nombre: 'Chompa Tejida Cuello Redondo Beige',
    descripcion: 'Chompa masculina de tejido punto fino con acabado acanalado en puños y pretina, cálida y suave al tacto.',
    precio: 139.00,
    stock: 11,
    imagenUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    categoria: 'Chompas',
    genero: 'Hombre'
  },
  {
    id: 15,
    nombre: 'Polerón Hoodie Streetwear Negro',
    descripcion: 'Hoodie para hombre en felpa perchada gruesa con capucha doble, bolsillo canguro frontal y caída relajada.',
    precio: 129.00,
    stock: 14,
    imagenUrl: 'https://images.pexels.com/photos/20516886/pexels-photo-20516886.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chompas',
    genero: 'Hombre'
  },

  // --- SHORTS HOMBRE (2) ---
  {
    id: 16,
    nombre: 'Shorts Chino Casual Neutral',
    descripcion: 'Bermuda masculina tipo chino en gabardina suave de algodón color arena, cómoda y fresca para el verano.',
    precio: 95.00,
    stock: 15,
    imagenUrl: 'https://images.pexels.com/photos/33065361/pexels-photo-33065361.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Shorts',
    genero: 'Hombre'
  },
  {
    id: 17,
    nombre: 'Shorts Denim Urban Verano',
    descripcion: 'Bermuda vaquera para hombre con lavado medio, cinco bolsillos funcionales y bastilla moderna.',
    precio: 89.90,
    stock: 13,
    imagenUrl: 'https://images.pexels.com/photos/33054122/pexels-photo-33054122.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Shorts',
    genero: 'Hombre'
  },

  // --- PANTALONES HOMBRE (3) ---
  {
    id: 18,
    nombre: 'Pantalón Gabardina Camel Relaxed',
    descripcion: 'Pantalón masculino de gabardina color camel con trabillas reforzadas, bolsillos diagonales y calce cómodo.',
    precio: 135.00,
    stock: 12,
    imagenUrl: '/uploads/1784150821563_download.webp',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },
  {
    id: 19,
    nombre: 'Pantalón Cargo Beige Streetwear',
    descripcion: 'Pantalón cargo para hombre de corte amplio con bolsillos laterales utilitarios en tono beige versátil.',
    precio: 149.00,
    stock: 11,
    imagenUrl: 'https://images.pexels.com/photos/28043689/pexels-photo-28043689.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },
  {
    id: 20,
    nombre: 'Pantalón Cargo Táctico Urbano',
    descripcion: 'Pantalón cargo masculino de alta resistencia con múltiples compartimentos y ajuste moderno al tobillo.',
    precio: 155.00,
    stock: 10,
    imagenUrl: 'https://images.pexels.com/photos/18239063/pexels-photo-18239063.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Pantalones',
    genero: 'Hombre'
  },

  // =========================================================
  // COLECCIÓN MUJER (20 PRENDAS - IMÁGENES EXCLUSIVAS MUJER)
  // =========================================================

  // --- POLOS MUJER (3) ---
  {
    id: 21,
    nombre: 'Polo Ringer Contraste Blanco/Negro',
    descripcion: 'Polo femenino de corte entallado con ribete negro en cuello y mangas, confección suave en algodón elástico.',
    precio: 79.00,
    stock: 20,
    imagenUrl: '/img/img3.webp',
    categoria: 'Polos',
    genero: 'Mujer'
  },
  {
    id: 22,
    nombre: 'Top Corset Brocado Noir',
    descripcion: 'Top femenino estructurado estilo corset en jacquard negro floral con lazo frontal y cierre posterior.',
    precio: 115.00,
    stock: 9,
    imagenUrl: '/img/img4.webp',
    categoria: 'Polos',
    genero: 'Mujer'
  },
  {
    id: 23,
    nombre: 'Polo Blanco Essential Mujer',
    descripcion: 'Polo blanco básico de algodón suave con silueta relajada y cuello redondo clásico para cualquier look.',
    precio: 65.00,
    stock: 18,
    imagenUrl: 'https://images.pexels.com/photos/20227572/pexels-photo-20227572.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Polos',
    genero: 'Mujer'
  },

  // --- JEANS MUJER (3) ---
  {
    id: 24,
    nombre: 'Jeans Mom Fit Tiro Alto',
    descripcion: 'Jeans femeninos de tiro alto con pierna recta holgada en lavado azul claro y denim 100% algodón.',
    precio: 145.00,
    stock: 14,
    imagenUrl: 'https://images.pexels.com/photos/40591905/pexels-photo-40591905.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Mujer'
  },
  {
    id: 25,
    nombre: 'Jeans Wide Leg Vintage Light Wash',
    descripcion: 'Jeans de pierna ancha y caída fluida con lavado vintage claro, ideales para combinar con tops cortos.',
    precio: 159.00,
    stock: 13,
    imagenUrl: 'https://images.pexels.com/photos/4920675/pexels-photo-4920675.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Mujer'
  },
  {
    id: 26,
    nombre: 'Jeans Straight Editorial Azul',
    descripcion: 'Jeans para mujer de corte recto estilizado en mezclilla azul medio con cintura definida.',
    precio: 155.00,
    stock: 11,
    imagenUrl: 'https://images.pexels.com/photos/13344607/pexels-photo-13344607.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Jeans',
    genero: 'Mujer'
  },

  // --- CHAQUETAS MUJER (2) ---
  {
    id: 27,
    nombre: 'Chaqueta Blazer Beige Oversize',
    descripcion: 'Blazer femenino sastrero de corte relajado en tono arena con hombreras suaves y forro interno.',
    precio: 229.00,
    stock: 8,
    imagenUrl: 'https://images.pexels.com/photos/9753303/pexels-photo-9753303.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chaquetas',
    genero: 'Mujer'
  },
  {
    id: 28,
    nombre: 'Chaqueta Sastrera Cropped Studio',
    descripcion: 'Chaqueta femenina estructurada con solapa clásica y textura premium para outfits urbanos o formales.',
    precio: 215.00,
    stock: 7,
    imagenUrl: 'https://images.pexels.com/photos/11145266/pexels-photo-11145266.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chaquetas',
    genero: 'Mujer'
  },

  // --- CASACAS MUJER (2) ---
  {
    id: 29,
    nombre: 'Casaca Denim Azul Clásico Mujer',
    descripcion: 'Casaca jean femenina con costuras marcadas, bolsillos frontales con solapa y lavado azul medio.',
    precio: 185.00,
    stock: 10,
    imagenUrl: 'https://images.pexels.com/photos/2245035/pexels-photo-2245035.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Casacas',
    genero: 'Mujer'
  },
  {
    id: 30,
    nombre: 'Casaca Cuero Negra Biker Mujer',
    descripcion: 'Casaca motera femenina en eco-cuero suave negro con cierres metálicos y corte entallado.',
    precio: 245.00,
    stock: 6,
    imagenUrl: 'https://images.pexels.com/photos/36484175/pexels-photo-36484175.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Casacas',
    genero: 'Mujer'
  },

  // --- CHOMPAS MUJER (3) ---
  {
    id: 31,
    nombre: 'Chompa Hoodie Fucsia Cyber',
    descripcion: 'Polerón con capucha para mujer en tono fucsia vibrante, felpa abrigadora de alto gramaje y corte oversize.',
    precio: 139.00,
    stock: 13,
    imagenUrl: '/img/screen.webp',
    categoria: 'Chompas',
    genero: 'Mujer'
  },
  {
    id: 32,
    nombre: 'Chompa Hoodie Oversize Café',
    descripcion: 'Sudadera con capucha femenina en tono tierra con interior afelpado y caída holgada súper cómoda.',
    precio: 135.00,
    stock: 12,
    imagenUrl: 'https://images.pexels.com/photos/16782255/pexels-photo-16782255.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chompas',
    genero: 'Mujer'
  },
  {
    id: 33,
    nombre: 'Chompa Cardigan Punto Suave',
    descripcion: 'Cardigan femenino de tejido suave con botones frontales y textura cálida ideal para media estación.',
    precio: 149.00,
    stock: 10,
    imagenUrl: 'https://images.pexels.com/photos/19515598/pexels-photo-19515598.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Chompas',
    genero: 'Mujer'
  },

  // --- SHORTS MUJER (2) ---
  {
    id: 34,
    nombre: 'Shorts Denim High-Waist Summer',
    descripcion: 'Short de mezclilla tiro alto para mujer con lavado celeste veraniego y bastilla deshilachada.',
    precio: 89.00,
    stock: 16,
    imagenUrl: 'https://images.pexels.com/photos/15125593/pexels-photo-15125593.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Shorts',
    genero: 'Mujer'
  },
  {
    id: 35,
    nombre: 'Shorts Denim Desgastados Verano',
    descripcion: 'Short jean femenino en lavado claro con bolsillos funcionales y calce cómodo para días soleados.',
    precio: 85.00,
    stock: 14,
    imagenUrl: 'https://images.pexels.com/photos/15335039/pexels-photo-15335039.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Shorts',
    genero: 'Mujer'
  },

  // --- PANTALONES MUJER (2) ---
  {
    id: 36,
    nombre: 'Pantalón Sastrero Blanco Editorial',
    descripcion: 'Pantalón de vestir femenino tiro alto con pinzas frontales, pierna recta amplia y caída elegante.',
    precio: 165.00,
    stock: 9,
    imagenUrl: 'https://images.pexels.com/photos/20791484/pexels-photo-20791484.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Pantalones',
    genero: 'Mujer'
  },
  {
    id: 37,
    nombre: 'Pantalón Efecto Cuero Tiro Alto',
    descripcion: 'Pantalón contemporáneo para mujer en eco-cuero satinado de tiro alto y forro suave interior.',
    precio: 175.00,
    stock: 7,
    imagenUrl: 'https://images.pexels.com/photos/20150935/pexels-photo-20150935.jpeg?auto=compress&cs=tinysrgb&w=800',
    categoria: 'Pantalones',
    genero: 'Mujer'
  },

  // --- FALDAS MUJER (3) ---
  {
    id: 38,
    nombre: 'Falda Lentejuelas Party Silver',
    descripcion: 'Mini falda de lentejuelas plateadas con forro suave interior, ideal para salidas nocturnas y fiestas.',
    precio: 129.50,
    stock: 8,
    imagenUrl: '/img/img2.webp',
    categoria: 'Faldas',
    genero: 'Mujer'
  },
  {
    id: 39,
    nombre: 'Falda Midi Satinada Esmeralda',
    descripcion: 'Falda midi con caída fluida en tejido satinado con cintura elástica invisible y movimiento natural.',
    precio: 119.00,
    stock: 10,
    imagenUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop',
    categoria: 'Faldas',
    genero: 'Mujer'
  },
  {
    id: 40,
    nombre: 'Falda Denim Urbana Tiro Alto',
    descripcion: 'Falda vaquera femenina de tiro alto con bolsillos clásicos y costuras en contraste para looks casuales.',
    precio: 109.00,
    stock: 12,
    imagenUrl: 'https://images.pexels.com/photos/5181697/pexels-photo-5181697.jpeg?auto=compress&cs=tinysrgb&w=800',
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
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.productos = parsed;
        } else {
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
    const genero = formData.get('genero') as string || 'Hombre';
    const imagenUrlDirecta = formData.get('imagenUrl') as string || '';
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
            imagenUrl: imagenUrlDirecta || '/img/img1.webp'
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
          imagenUrl: imagenUrlDirecta || '/img/img1.webp'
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
