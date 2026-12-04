import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../shared/services/auth.service';
import {SearchService} from '../../shared/services/search.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private searchService = inject(SearchService);

  user$ = this.authService.user$;
  searchQuery = '';

  logout() {
    this.authService.logout().then(r => this.router.navigate(['/login']),);
  }

  onSearchSubmit() {
    this.searchService.setSearchQuery(this.searchQuery);
  }
}
