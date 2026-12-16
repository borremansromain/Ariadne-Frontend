import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Keycloak from 'keycloak-js';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly keycloak = inject(Keycloak);
  protected readonly title = signal('ariadne-frontend');
  protected readonly authenticated = signal(this.keycloak.authenticated ?? false);

  protected login(): void {
    this.keycloak.login();
  }

  protected logout(): void {
    this.keycloak.logout({ redirectUri: window.location.origin });
  }
}
