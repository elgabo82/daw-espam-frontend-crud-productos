import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { RoleService } from '../../core/services/role.service';
import { showConfirm, showError, showSuccess } from '../../shared/utils/alerts';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  private userService = inject(UserService);
  private roleService = inject(RoleService);
  private fb = inject(FormBuilder);

  users: any[] = [];
  roles: any[] = [];
  selectedId: number | null = null;
  loading = false;

  form = this.fb.group({
    nombre: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: [''],
    roleId: [null, [Validators.required]],
    estado: [true, [Validators.required]]
  });

  ngOnInit(): void {
    this.loadRoles();
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getAll().subscribe({
      next: (res) => {
        this.users = res.data || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        showError('Error', 'No fue posible cargar usuarios');
      }
    });
  }

  loadRoles(): void {
    this.roleService.getAll().subscribe({
      next: (res) => {
        this.roles = res.data || [];
      },
      error: () => {
        showError('Error', 'No fue posible cargar roles');
      }
    });
  }

  edit(item: any): void {
    this.selectedId = item.id;
    this.form.patchValue({
      nombre: item.nombre,
      email: item.email,
      password: '',
      roleId: item.rol?.id ?? item.roleId ?? null,
      estado: item.estado
    });
  }

  resetForm(): void {
    this.selectedId = null;
    this.form.reset({
      nombre: '',
      email: '',
      password: '',
      roleId: null,
      estado: true
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: any = { ...this.form.getRawValue() };

    if (this.selectedId) {
      if (!payload.password) {
        delete payload.password;
      }
    } else {
      if (!payload.password) {
        showError('Validación', 'La contraseña es obligatoria para crear usuarios');
        return;
      }
    }

    const request = this.selectedId
      ? this.userService.update(this.selectedId, payload)
      : this.userService.create(payload);

    request.subscribe({
      next: () => {
        showSuccess(
          'Correcto',
          this.selectedId ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente'
        );
        this.resetForm();
        this.loadUsers();
      },
      error: (err) => {
        showError('Error', err?.error?.message || 'No fue posible guardar el usuario');
      }
    });
  }

  async remove(item: any): Promise<void> {
    const result = await showConfirm('Eliminar', `¿Desea eliminar al usuario "${item.nombre}"?`);
    if (!result.isConfirmed) return;

    this.userService.delete(item.id).subscribe({
      next: () => {
        showSuccess('Eliminado', 'Usuario eliminado correctamente');
        this.loadUsers();
      },
      error: () => {
        showError('Error', 'No fue posible eliminar el usuario');
      }
    });
  }
}
