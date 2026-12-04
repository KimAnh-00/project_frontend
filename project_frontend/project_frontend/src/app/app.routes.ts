import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import {LoginComponent} from './auth/login/login';

import {RegisterComponent} from './auth/register/register';
import { CategoryComponent } from './features/categories/pages/category';
import { ProductComponent } from './features/products/pages/product';


export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: HomeComponent},
    {path: 'login', component: LoginComponent},
    {path: 'register', component: RegisterComponent},
    {path: 'product', component: ProductComponent},
    {path: 'category', component: CategoryComponent},
    {path: '**', redirectTo: 'home' }
];
