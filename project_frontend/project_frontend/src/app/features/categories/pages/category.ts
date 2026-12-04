import { Category as CategoryModel } from '../models/category.model';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule, FormsModule
} from '@angular/forms';
import { CategoryService } from '../services/category.service';


declare const bootstrap: any;

@Component({
  selector: 'app-department',
  standalone: true,
  templateUrl: './category.html',
  styleUrls: ['./category.css'],
  imports: [CommonModule, ReactiveFormsModule, FormsModule]
})
export class CategoryComponent implements OnInit {

  categories: CategoryModel[] = [];
  searchText = '';

  categoryForm!: FormGroup;

  modal: any;
  isEdit = false;
  selectedId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService
  ) {}



  ngOnInit() {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });

    this.categoryService.getCategories().subscribe((data: CategoryModel[]) => {
      this.categories = data.map(cat => ({ ...cat, createAt: new Date(), updateAt: new Date() }));
    });
  }

  openAddModal() {
    this.isEdit = false;
    this.selectedId = null;
    this.categoryForm.reset();
    const modalEl = document.getElementById('categoryModal');
    this.modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    this.modal.show();
  }

  openEditModal(cat: CategoryModel) {
    this.isEdit = true;
    this.selectedId = cat.id!;
    this.categoryForm.patchValue({
      name: cat.name,
      description: cat.description
      
    });

    const modalEl = document.getElementById('categoryModal');
    this.modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    this.modal.show();
  }

  createCategory() {
    if (this.categoryForm.invalid) return;

    const { name, description } = this.categoryForm.value;

    if (this.isEdit && this.selectedId) {
      this.categoryService.updateCategory(this.selectedId, {name, description}).subscribe(() => this.refreshCategories());
    } else {
      this.categoryService.createCategory(name, description).subscribe(() => this.refreshCategories());
    }

    this.modal.hide();
  }

  refreshCategories() {
    this.categoryService.getCategories()
      .subscribe(data => this.categories = data);
  }

  deleteCategory(id: string | undefined) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this category?')) return;
    this.categoryService.deleteCategory(id);
  }

  get filteredCategories() {
    const search = this.searchText.toLowerCase();
    return this.categories.filter(cat =>
      cat.name.toLowerCase().includes(search)
    );
  }
}
