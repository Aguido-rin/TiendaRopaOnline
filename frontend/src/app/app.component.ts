import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  RouterOutlet,
  RouterModule,
  Router,
  NavigationEnd,
} from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CartService } from './core/services/cart.service';
import { User } from './core/models/user.model';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  currentUser: User | null = null;
  cartCount: number = 0;
  showLayout = true;
  isMobileMenuOpen = false;
  searchQuery: string = '';

  // Controles de los menús desplegables
  isUserDropdownOpen = false;
  isAdminDropdownOpen = false;
  isAdmin = false;

  constructor(
    private readonly authService: AuthService,
    private readonly cartService: CartService,
    private readonly router: Router,
  ) {}

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleUserDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
    this.isAdminDropdownOpen = false;
  }

  toggleAdminDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isAdminDropdownOpen = !this.isAdminDropdownOpen;
    this.isUserDropdownOpen = false;
  }

  @HostListener('document:click')
  closeDropdowns(): void {
    this.isUserDropdownOpen = false;
    this.isAdminDropdownOpen = false;
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/catalogo'], {
        queryParams: { q: this.searchQuery.trim() }
      });
      this.searchQuery = '';
      this.isMobileMenuOpen = false;
    }
  }

  onSubscribeNewsletter(event: Event): void {
    event.preventDefault();
    alert('¡Gracias por suscribirte al club de Nova Shop! Te enviaremos novedades pronto.');
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.showLayout = !event.urlAfterRedirects.startsWith('/auth');
      });

    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;

      if (user) {
        const checkUser = user as any;
        const roleName = checkUser.role?.name?.toUpperCase() || '';
        const isRoleAdmin = roleName === 'ADMIN' || roleName === 'ROLE_ADMIN';
        const isEmailAdmin = (user.email || '').toLowerCase().includes('admin');
        this.isAdmin = isRoleAdmin || isEmailAdmin;
      } else {
        this.isAdmin = false;
      }
    });

    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getTotalItemsCount();
    });
  }

  logout(): void {
    this.authService.logout();
    this.isUserDropdownOpen = false;
    this.isAdminDropdownOpen = false;
    this.router.navigate(['/']);
  }
}
