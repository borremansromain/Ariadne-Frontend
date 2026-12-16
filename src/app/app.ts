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

  protected logout(): void {
    this.keycloak.logout(window.location.origin);
  }
}
