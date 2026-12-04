  import { Component, OnInit, OnDestroy, inject } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
  import { combineLatest, Observable, startWith, Subscription } from 'rxjs';
  import { map, take } from 'rxjs/operators';

  import { ProductService } from '../services/product.service';
  import { Product, ProductStatus } from '../models/product.model';
  import { Category } from '../../categories/models/category.model';
  import { CategoryService } from '../../categories/services/category.service';
  import { SearchService } from '../../../shared/services/search.service';

  declare const bootstrap: any;

  @Component({
    selector: 'app-product',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
    templateUrl:'./product.html',
    styleUrls: ['./product.css']
  })
  export class ProductComponent implements OnInit, OnDestroy {

    addForm!: FormGroup;
    updateForm!: FormGroup;

    addModal: any;
    updateModal: any;
    deleteModal: any;

    addError = '';
    addSuccess = '';
    errorMessage = '';
    successMessage = '';
    deleteError = '';

    searchQuery = '';
    productToDelete: { id: string; name: string } | null = null;

    categories: Category[] = [];

    private productService = inject(ProductService);
    private categoryService = inject(CategoryService);
    private searchService = inject(SearchService);

    products$!: Observable<Product[]>;
    filteredProducts$!: Observable<Product[]>;
    private sub = new Subscription();

    protected readonly ProductStatus = ProductStatus;

    constructor(private fb: FormBuilder) {
      this.products$ = this.productService.getProducts();
    }

    ngOnInit(): void {
      this.loadCategories();
      this.initForms();
      this.initFilteredProducts();
    }

    ngOnDestroy(): void {
      this.sub.unsubscribe();
    }

    // ================= LOAD CATEGORIES =================
    private loadCategories() {
      this.categoryService.getCategories().subscribe(cats => this.categories = cats);
    }

    // ================= FORMS =================
    private initForms() {
    this.addForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      categoryId: ['', Validators.required],
      description: [''],
      quantity: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      discountPercent: [0],
      status: [ProductStatus.AVAILABLE]
    });

      this.updateForm = this.fb.group({
        id: [''],
        name: ['', [Validators.required, Validators.minLength(2)]],
        categoryId: ['', Validators.required],
        description: [''],
        quantity: [0, [Validators.required, Validators.min(0)]],
        price: [0, [Validators.required, Validators.min(0)]],
        discountPercent: [0],
        status: [ProductStatus.AVAILABLE]
      });
    }

    // ================= FILTER =================
    private initFilteredProducts() {
      this.filteredProducts$ = combineLatest([
        this.products$,
        this.searchService.getSearchQuery().pipe(startWith(''))
      ]).pipe(
        map(([products, query]) => {
          if (!query.trim()) return products;
          const q = query.toLowerCase();
          return products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.categoryId.toLowerCase().includes(q) ||
            p.status.toLowerCase().includes(q)
          );
        })
      );
    }

    onSearchSubmit() {
      this.searchService.setSearchQuery(this.searchQuery);
    }



    openUpdateModal(id?: string) {
      if (!id) return;

      this.sub.add(
        this.filteredProducts$.pipe(take(1)).subscribe(list => {
          const prod = list.find(p => p.id === id);
          if (prod) {
            this.updateForm.patchValue({
              id: prod.id,
              name: prod.name,
              categoryId: prod.categoryId,
              description: prod.description || '',
              quantity: prod.quantity,
              price: prod.price,
              discountPercent: prod.discountPercent || 0,
              status: prod.status
            });

            this.errorMessage = '';
            this.successMessage = ''; 

            this.updateModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('updateModal'));
            this.updateModal.show();
          }
        })
      );
    }

    // ================= ADD PRODUCT =================
    openAddModal(): void {
      this.addForm.reset({
        name: '',
        categoryId: '',
        description: '',
        quantity: 0,
        price: 0,
        discountPercent: 0,
        status: ProductStatus.AVAILABLE
      });
      this.addError = '';
      this.addSuccess = '';

      this.addModal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById('addItemModal')
      );
      this.addModal.show();
    }

    async confirmAdd(): Promise<void> {
      if (this.addForm.invalid) {
        this.addForm.markAllAsTouched();
        this.addError = 'Vui lòng nhập đầy đủ thông tin';
        return;
      }

      const v = this.addForm.value;
      const category = this.categories.find(c => c.id === v.categoryId);

      if (!category) {
        this.addError = 'Danh mục không hợp lệ';
        return;
      }

      const product: Product = {
        name: v.name,
        categoryId: category.id!,
        description: v.description ?? '',
        quantity: v.quantity,
        price: v.price,
        discountPercent: v.discountPercent ?? 0,
        status: v.status
      };

      await this.productService.addProduct(product);

      this.addSuccess = 'Thêm sản phẩm thành công';

      setTimeout(() => {
        this.addModal.hide();
        this.addForm.reset({ status: ProductStatus.AVAILABLE });
      }, 1000);
    }

    getCategoryName(id: string): string {
    return this.categories.find(c => c.id === id)?.name || '-';
  }

    // ================= UPDATE PRODUCT =================
    async confirmUpdate() {
      if (this.updateForm.invalid) {
        this.updateForm.markAllAsTouched();
        this.errorMessage = 'Dữ liệu không hợp lệ';
        return;
      }

      const { id, ...formValue } = this.updateForm.value;

      const selectedCategory: Category | undefined = this.categories.find(
        c => c.id === formValue.categoryId
      );

      if (!selectedCategory) {
        this.errorMessage = 'Vui lòng chọn danh mục hợp lệ.';
        return;
      }

      const updatedProduct: Partial<Product> = {
        name: formValue.name,
        categoryId: selectedCategory.id!,
        description: formValue.description || '',
        quantity: formValue.quantity,
        price: formValue.price,
        discountPercent: formValue.discountPercent || 0,
        status: formValue.status
      };

      try {
        await this.productService.updateProduct(id, updatedProduct);
        this.successMessage = 'Cập nhật thành công!';
        setTimeout(() => {
          this.updateModal.hide();
        }, 1200);
      } catch (err: any) {
        this.errorMessage = err.message || 'Cập nhật thất bại';
        console.error(err);
      }
    }

    // ================= DELETE =================
    openDeleteModal(id?: string) {
      if (!id) return;

      this.sub.add(
        this.filteredProducts$.pipe(take(1)).subscribe(list => {
          const prod = list.find(p => p.id === id);
          if (prod) {
            this.productToDelete = { id: prod.id!, name: prod.name };
            this.deleteModal = bootstrap.Modal.getOrCreateInstance(
              document.getElementById('deleteModal')
            );
            this.deleteModal.show();
          }
        })
      );
    }

    async confirmDelete() {
      if (!this.productToDelete) return;
      await this.productService.deleteProduct(this.productToDelete.id);
      this.deleteModal.hide();
      this.productToDelete = null;
    }
  }