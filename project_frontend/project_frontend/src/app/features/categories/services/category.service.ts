
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  deleteDoc,
  updateDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import {Category} from '../models/category.model';
import {HttpClient} from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private apiUrl = 'http://localhost:3000/category';
  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl);
  }

  createCategory(name: string, description: string): Observable<Category> {
    return this.http.post<Category>(this.apiUrl, { name, description });
  }

  updateCategory(id: string, data: Partial<Category>) {
    return this.http.put<Category>(`${this.apiUrl}/${id}`, { id, data });
  }

  deleteCategory(id: string) {
    return this.http.delete<Category>(`${this.apiUrl}/${id}`);
  }
}
