import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PedidoService, PedidoCompleto } from '../../../../core/services/pedido.service';
import { ProductoService } from '../../../../core/services/producto.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  kpis = [
    { title: 'VENTAS TOTALES', value: 'S/ 0.00' },
    { title: 'PEDIDOS REGISTRADOS', value: '0' },
    { title: 'PRODUCTOS ACTIVOS', value: '0' }
  ];

  recentOrders: PedidoCompleto[] = [];
  vistaActual: 'TODOS' | 'PENDIENTE' | 'ENVIADO' | 'ENTREGADO' = 'TODOS';

  constructor(
    private readonly pedidoService: PedidoService,
    private readonly productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarDatosDashboard();
  }

  cargarDatosDashboard(): void {
    // 1. Cargar Pedidos y calcular ventas
    this.pedidoService.getPedidos().subscribe(pedidos => {
      this.recentOrders = pedidos;

      const totalVentas = pedidos.reduce((acc, p) => acc + (p.total || 0), 0);
      this.kpis[0].value = `S/ ${totalVentas.toFixed(2)}`;
      this.kpis[1].value = pedidos.length.toString();
    });

    // 2. Cargar total de productos activos
    this.productoService.getProductos().subscribe(prods => {
      this.kpis[2].value = prods.length.toString();
    });
  }

  filtrarPorEstado(estado: 'TODOS' | 'PENDIENTE' | 'ENVIADO' | 'ENTREGADO'): void {
    this.vistaActual = estado;
  }

  get pedidosFiltrados(): PedidoCompleto[] {
    if (this.vistaActual === 'TODOS') {
      return this.recentOrders;
    }
    return this.recentOrders.filter(o => o.estado === this.vistaActual);
  }

  cambiarEstado(pedido: PedidoCompleto, nuevoEstado: string): void {
    this.pedidoService.actualizarEstado(pedido.id, nuevoEstado).subscribe(() => {
      pedido.estado = nuevoEstado;
      this.cargarDatosDashboard();
    });
  }

  eliminarPedido(id: number): void {
    if (confirm(`¿Eliminar permanentemente la orden #${id}?`)) {
      this.pedidoService.deletePedido(id).subscribe(() => {
        this.recentOrders = this.recentOrders.filter(p => p.id !== id);
        this.cargarDatosDashboard();
      });
    }
  }
}
