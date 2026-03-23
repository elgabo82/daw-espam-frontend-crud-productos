import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TokenService } from '../../core/services/token.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="row g-4">
      <div class="col-12">
        <div class="card border-0 shadow-sm rounded-4">
          <div class="card-body p-4">
            <h3 class="fw-bold mb-2">Bienvenido</h3>
            <p class="text-muted mb-0">
              Usuario: {{ user?.nombres }} | Rol: {{ user?.rol?.nombre }}
            </p>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h6 class="text-muted">Usuarios</h6>
            <h2 class="fw-bold">Gestión</h2>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h6 class="text-muted">Roles</h6>
            <h2 class="fw-bold">Permisos</h2>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h6 class="text-muted">Categorías</h6>
            <h2 class="fw-bold">Inventario</h2>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="card-body">
            <h6 class="text-muted">Productos</h6>
            <h2 class="fw-bold">Control</h2>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  private tokenService = inject(TokenService);
  user = this.tokenService.getUser();
}
