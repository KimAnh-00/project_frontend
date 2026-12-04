import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  deleteDoc,
  doc,
  setDoc
} from '@angular/fire/firestore';
import { serverTimestamp } from 'firebase/firestore';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private firestore = inject(Firestore);
  private productsCol = collection(this.firestore, 'Products');

  // GET ALL PRODUCTS
  getProducts(): Observable<Product[]> {
    return collectionData(this.productsCol, { idField: 'id' }) as Observable<Product[]>;
  }

  // ADD PRODUCT
  addProduct(data: Partial<Product>) {
    return addDoc(this.productsCol, {
      ...data,
      finalPrice: this.calcFinalPrice(data),
      createdAt: serverTimestamp()
    });
  }

  // UPDATE PRODUCT
  updateProduct(id: string, data: Partial<Product>) {
    return setDoc(
      doc(this.firestore, 'Products', id),
      {
        ...data,
        finalPrice: this.calcFinalPrice(data),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  }

  // DELETE PRODUCT
  deleteProduct(id: string) {
    return deleteDoc(doc(this.firestore, 'Products', id));
  }

  // CALCULATE FINAL PRICE
  private calcFinalPrice(data: Partial<Product>): number | null {
    if (data.price == null) return null;
    const discount = data.discountPercent ?? 0;
    return data.price - (data.price * discount) / 100;
  }
}
