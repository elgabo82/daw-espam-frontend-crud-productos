import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoleService } from '../../core/services/role.service';
import { showConfirm, showError, showSuccess } from '../../shared/utils/alerts';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './roles.component.html'
})
export class RolesComponent implements OnInit {
  private roleService = inject(RoleService);
  private fb = inject(FormBuilder);

  roles: any[] = [];
  selectedId: number | null = null;
  loading = false;

  form = this.fb.group({
    nombre: ['', [Validators.required]],
    descripcion: ['']
  });

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.loading = true;
    this.roleService.getAll().subscribe({
      next: (res) => {
        this.roles = res.data || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        showError('Error', 'No fue posible cargar roles');
      }
    });
  }

  edit(item: any): void {
    this.selectedId = item.id;
    this.form.patchValue({
      nombre: item.nombre,
      descripcion: item.descripcion
    });
  }

  resetForm(): void {
    this.selectedId = null;
    this.form.reset({
      nombre: '',
      descripcion: ''
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    const request = this.selectedId
      ? this.roleService.update(this.selectedId, payload)
      : this.roleService.create(payload);

    request.subscribe({
      next: () => {
        showSuccess(
          'Correcto',
          this.selectedId ? 'Rol actualizado correctamente' : 'Rol creado correctamente'
        );
        this.resetForm();
        this.loadRoles();
      },
      error: (err) => {
        showError('Error', err?.error?.message || 'No fue posible guardar el rol');
      }
    });
  }

  async remove(item: any): Promise<void> {
    const result = await showConfirm('Eliminar', `¿Desea eliminar el rol "${item.nombre}"?`);
    if (!result.isConfirmed) return;

    this.roleService.delete(item.id).subscribe({
      next: () => {
        showSuccess('Eliminado', 'Rol eliminado correctamente');
        this.loadRoles();
      },
      error: () => {
        showError('Error', 'No fue posible eliminar el rol');
      }
    });
  }
}
