import { Category } from '../../categories/models/category.model';

export enum ProductStatus {
  AVAILABLE = 'AVAILABLE',
  OUT_OF_STOCK = 'OUT_OF_STOCK'
}

export interface Product {
  id?: string;
  name: string;
  categoryId: string;
  // category: Category;
  description?: string;
  quantity: number;
  status: ProductStatus;
  price: number;
  discountPercent?: number;
  createdAt?: any;
  updatedAt?: any;
}
