import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Pedido } from '../models/pedido.model';
import { ProductoService } from './producto.service';

const STORAGE_KEY = 'tienda_pedidos';

export interface PedidoCompleto {
  id: number;
  clienteNombre: string;
  clienteEmail: string;
  producto?: {
    id: number;
    nombre: string;
    precio: number;
    imagenUrl?: string;
  };
  cantidad: number;
  total: number;
  estado: string; // PENDIENTE, ENVIADO, ENTREGADO, CANCELADO
  fecha?: string;
}

const SEED_PEDIDOS: PedidoCompleto[] = [
  {
    id: 1045,
    clienteNombre: 'María López',
    clienteEmail: 'maria.lopez@example.com',
    producto: {
      id: 38,
      nombre: 'Falda Lentejuelas Party Silver',
      precio: 129.50,
      imagenUrl: '/img/img2.webp'
    },
    cantidad: 1,
    total: 129.50,
    estado: 'PENDIENTE',
    fecha: '2026-10-25'
  },
  {
    id: 1046,
    clienteNombre: 'Carlos Ruiz',
    clienteEmail: 'carlos.ruiz@example.com',
    producto: {
      id: 10,
      nombre: 'Casaca Denim Vintage Oversize',
      precio: 189.90,
      imagenUrl: 'https://images.pexels.com/photos/2657223/pexels-photo-2657223.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    cantidad: 2,
    total: 379.80,
    estado: 'ENVIADO',
    fecha: '2026-10-24'
  },
  {
    id: 1047,
    clienteNombre: 'Ana Soto',
    clienteEmail: 'cliente@novashop.pe',
    producto: {
      id: 21,
      nombre: 'Polo Ringer Contraste Blanco/Negro',
      precio: 79.00,
      imagenUrl: '/img/img3.webp'
    },
    cantidad: 1,
    total: 79.00,
    estado: 'ENTREGADO',
    fecha: '2026-10-23'
  }
];

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private pedidos: PedidoCompleto[] = [];

  constructor(private readonly productoService: ProductoService) {
    this.cargarDesdeStorage();
  }

  private cargarDesdeStorage(): void {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        this.pedidos = JSON.parse(data);
      } catch {
        this.pedidos = [...SEED_PEDIDOS];
        this.guardarEnStorage();
      }
    } else {
      this.pedidos = [...SEED_PEDIDOS];
      this.guardarEnStorage();
    }
  }

  private guardarEnStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.pedidos));
  }

  // Registrar orden de compra simulada en memoria y localStorage
  crearPedido(pedido: Pedido): Observable<any> {
    this.cargarDesdeStorage();
    const nuevoId = this.pedidos.length > 0 ? Math.max(...this.pedidos.map(p => p.id)) + 1 : 1048;

    // Buscar información del producto para adjuntarla
    return new Observable(observer => {
      this.productoService.getProductoById(pedido.productoId).subscribe(producto => {
        const precio = producto?.precio || 80.00;
        const total = precio * (pedido.cantidad || 1);

        const nuevoPedido: PedidoCompleto = {
          id: nuevoId,
          clienteNombre: pedido.clienteNombre || 'Cliente Invitado',
          clienteEmail: pedido.clienteEmail || 'cliente@novashop.pe',
          producto: {
            id: pedido.productoId,
            nombre: producto?.nombre || 'Prenda Seleccionada',
            precio: precio,
            imagenUrl: producto?.imagenUrl || '/img/img1.webp'
          },
          cantidad: pedido.cantidad,
          total: total,
          estado: 'PENDIENTE',
          fecha: new Date().toISOString().split('T')[0]
        };

        this.pedidos.unshift(nuevoPedido);
        this.guardarEnStorage();

        observer.next(nuevoPedido);
        observer.complete();
      });
    });
  }

  // Listar pedidos registrados
  getPedidos(): Observable<PedidoCompleto[]> {
    this.cargarDesdeStorage();
    return of([...this.pedidos]).pipe(delay(100));
  }

  // Eliminar o cancelar pedido
  deletePedido(id: number): Observable<any> {
    this.cargarDesdeStorage();
    this.pedidos = this.pedidos.filter(p => p.id !== id);
    this.guardarEnStorage();
    return of({ success: true }).pipe(delay(100));
  }

  // Actualizar estado de un pedido (PENDIENTE, ENVIADO, ENTREGADO, CANCELADO)
  actualizarEstado(id: number, nuevoEstado: string): Observable<PedidoCompleto | null> {
    this.cargarDesdeStorage();
    const idx = this.pedidos.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.pedidos[idx].estado = nuevoEstado;
      this.guardarEnStorage();
      return of({ ...this.pedidos[idx] }).pipe(delay(100));
    }
    return of(null);
  }
}
