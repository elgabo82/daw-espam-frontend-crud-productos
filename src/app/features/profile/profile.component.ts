import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { TokenService } from '../../core/services/token.service';
import { showError } from '../../shared/utils/alerts';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  private authService = inject(AuthService);
  private tokenService = inject(TokenService);

  loading = false;
  profile: any = this.tokenService.getUser();

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading = true;
    this.authService.profile().subscribe({
      next: (res: any) => {
        this.profile = res?.data || this.profile;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        showError('Error', 'No fue posible cargar el perfil');
      }
    });
  }
}
