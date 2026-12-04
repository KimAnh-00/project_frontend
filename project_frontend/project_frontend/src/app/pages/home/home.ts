import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { Product, ProductStatus } from '../../features/products/models/product.model'; // Điều chỉnh đường dẫn nếu cần
import { Category } from '../../features/categories/models/category.model';           // Điều chỉnh đường dẫn nếu cần
import { ProductService } from '../../features/products/services/product.service';     // Điều chỉnh đường dẫn nếu cần
import { CategoryService } from '../../features/categories/services/category.service'; // Điều chỉnh đường dẫn nếu cần

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  products$!: Observable<Product[]>;
  availableCount$!: Observable<number>;
  outOfStockCount$!: Observable<number>;

  categories: Category[] = [];

  readonly ProductStatus = ProductStatus;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.products$ = this.productService.getProducts();

    this.availableCount$ = this.products$.pipe(
      map(products => (products ?? []).filter(p => p.status === ProductStatus.AVAILABLE).length)
    );

    this.outOfStockCount$ = this.products$.pipe(
      map(products => (products ?? []).filter(p => p.status === ProductStatus.OUT_OF_STOCK).length)
    );

    this.categoryService.getCategories().subscribe(cats => this.categories = cats);
  }

  getCategoryName(categoryId: string): string {
    return this.categories.find(c => c.id === categoryId)?.name || '-';
  }
}