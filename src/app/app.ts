import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly keycloak = inject(KeycloakService);
  protected readonly title = signal('ariadne-frontend');
  protected readonly authenticated = signal(this.keycloak.isLoggedIn());

  protected login(): void {
    this.keycloak.login();
  }

  protected logout(): void {
    this.keycloak.logout(window.location.origin);
  }
}
