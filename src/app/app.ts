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
  protected readonly authenticated = signal(false);
  protected readonly initializing = signal(true);
  protected readonly authError = signal<string | null>(null);

  constructor() {
    void this.initializeKeycloak();
  }

  private async initializeKeycloak(): Promise<void> {
    try {
      await this.keycloak.init({
        onLoad: 'check-sso',
        checkLoginIframe: false,
        pkceMethod: 'S256',
      });
      this.authenticated.set(this.keycloak.authenticated ?? false);
    } catch (error) {
      this.authError.set(error instanceof Error ? error.message : String(error));
    } finally {
      this.initializing.set(false);
    }
  }

  protected login(): void {
    this.keycloak.login();
  }

  protected logout(): void {
    this.keycloak.logout({ redirectUri: window.location.origin });
  }
}
