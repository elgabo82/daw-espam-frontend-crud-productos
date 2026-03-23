import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../core/services/category.service';
import { showConfirm, showError, showSuccess } from '../../shared/utils/alerts';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categories.component.html'
})
export class CategoriesComponent implements OnInit {
  private service = inject(CategoryService);
  private fb = inject(FormBuilder);

  categories: any[] = [];
  selectedId: number | null = null;
  loading = false;

  form = this.fb.group({
    nombre: ['', [Validators.required]],
    descripcion: ['']
  });

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (res) => {
        this.categories = res.data || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        showError('Error', 'No fue posible cargar categorías');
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
    this.form.reset();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();

    const request = this.selectedId
      ? this.service.update(this.selectedId, payload)
      : this.service.create(payload);

    request.subscribe({
      next: () => {
        showSuccess('Correcto', this.selectedId ? 'Categoría actualizada' : 'Categoría creada');
        this.resetForm();
        this.loadData();
      },
      error: (err) => {
        showError('Error', err?.error?.message || 'No fue posible guardar');
      }
    });
  }

  async remove(item: any): Promise<void> {
    const result = await showConfirm('Eliminar', `¿Desea eliminar la categoría "${item.nombre}"?`);
    if (!result.isConfirmed) return;

    this.service.delete(item.id).subscribe({
      next: () => {
        showSuccess('Eliminado', 'La categoría fue eliminada');
        this.loadData();
      },
      error: () => {
        showError('Error', 'No fue posible eliminar');
      }
    });
  }
}
