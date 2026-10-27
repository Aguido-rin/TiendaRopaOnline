# TIENDA DE ROPA ONLINE - FRONTEND VISUAL (100% JS/TS)

Plataforma de comercio electrónico de moda y ropa diseñada exclusivamente en **Frontend** con **Angular 19** y gestionada al 100% mediante **JavaScript / TypeScript** en el cliente (sin dependencias de backend ni bases de datos externas).

---

### 🚀 Cómo Ejecutar el Proyecto

1. **Entrar al directorio del frontend:**
   ```bash
   cd frontend
   ```

2. **Instalar dependencias (si es primera vez):**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm start
   ```

4. **Abrir en el navegador:**
   [http://localhost:4200](http://localhost:4200)

---

### 🛍️ Pantallas y Módulos Gestionados

* **Inicio (Home):** Banner hero de temporada, categorías destacadas con navegación directa (`Casacas`, `Faldas`, `Polos`, `Corsets`).
* **Catálogo:** Filtros interactivos en tiempo real por categoría, buscador de prendas, ordenamiento por precio y relevancia, adición rápida a la bolsa de compras con notificaciones visuales.
* **Bolsa de Compras (Carrito):** Control de cantidades, cálculo dinámico de subtotales y totales en Soles (`PEN`), estimador de envío para Perú y confirmación de compra interactiva.
* **Autenticación (Login & Registro):** Flujo de inicio de sesión con botones de acceso rápido de demostración (*1-clic Demo Admin* y *Demo Cliente*) y persistencia de sesión en `localStorage`.
* **Panel de Administrador (Dashboard):**
  - Métricas e indicadores clave (KPIs) en tiempo real: ventas totales acumuladas, número de pedidos y prendas activas.
  - Gestión integral de pedidos con cambio de estados (`PENDIENTE`, `ENVIADO`, `ENTREGADO`, `CANCELADO`) y eliminación.
* **Gestión de Productos (Admin):** Mantenimiento completo (CRUD) de prendas con subida de fotos locales y opción de restablecer el catálogo de muestra.
* **Perfil de Usuario:** Datos de cuenta, libreta de direcciones guardadas, monederos y métodos de pago, pedidos realizados y lista de deseos (*wishlist*).
* **Páginas Informativas:** Dónde/Cómo Comprar, Información de Envíos, Términos y Condiciones, y Políticas de Privacidad.
