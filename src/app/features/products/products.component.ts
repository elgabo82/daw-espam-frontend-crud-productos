import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { showConfirm, showError, showSuccess } from '../../shared/utils/alerts';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private fb = inject(FormBuilder);

  products: any[] = [];
  categories: any[] = [];
  selectedId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required]],
    descripcion: [''],
    precio: [0, [Validators.required]],
    stock: [0, [Validators.required]],
    estado: [true, [Validators.required]],
    categoryId: [null, [Validators.required]]
  });

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (res) => this.categories = res.data || [],
      error: () => showError('Error', 'No fue posible cargar categorías')
    });
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (res) => this.products = res.data || [],
      error: () => showError('Error', 'No fue posible cargar productos')
    });
  }

  edit(item: any): void {
    this.selectedId = item.id;
    this.form.patchValue({
      nombre: item.nombre,
      descripcion: item.descripcion,
      precio: item.precio,
      stock: item.stock,
      estado: item.estado,
      categoryId: item.categoryId
    });
  }

  resetForm(): void {
    this.selectedId = null;
    this.form.reset({
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      estado: true,
      categoryId: null
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    const request = this.selectedId
      ? this.productService.update(this.selectedId, payload)
      : this.productService.create(payload);

    request.subscribe({
      next: () => {
        showSuccess('Correcto', this.selectedId ? 'Producto actualizado' : 'Producto creado');
        this.resetForm();
        this.loadProducts();
      },
      error: (err) => showError('Error', err?.error?.message || 'No fue posible guardar')
    });
  }

  async remove(item: any): Promise<void> {
    const result = await showConfirm('Eliminar', `¿Desea eliminar el producto "${item.nombre}"?`);
    if (!result.isConfirmed) return;

    this.productService.delete(item.id).subscribe({
      next: () => {
        showSuccess('Eliminado', 'El producto fue eliminado');
        this.loadProducts();
      },
      error: () => showError('Error', 'No fue posible eliminar')
    });
  }
}
