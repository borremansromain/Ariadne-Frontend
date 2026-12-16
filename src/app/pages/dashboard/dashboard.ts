import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <section class="welcome-card">
      <p class="eyebrow">Connexion réussie</p>
      <h2>Bienvenue dans Ariadne</h2>
      <p>Le frontend est maintenant protégé par Keycloak. La prochaine étape sera de connecter les projets à l’API Spring Boot.</p>
    </section>
  `,
  styles: `
    .welcome-card {
      max-width: 46rem;
      padding: 2rem;
      border-radius: 1rem;
      background: white;
      box-shadow: 0 0.5rem 2rem rgba(23, 32, 51, 0.08);
    }
    .eyebrow { color: #b57d00; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
    h2 { margin: .5rem 0 1rem; }
  `,
})
export class Dashboard {}
