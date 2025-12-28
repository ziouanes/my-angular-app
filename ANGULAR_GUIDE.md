# Angular Learning Guide

Welcome to your first Angular project! This guide will help you understand the basics and get started with Angular development.

## Project Structure

```
my-angular-app/
├── src/
│   ├── app/
│   │   ├── components/        # Your custom components
│   │   │   ├── hero/         # Home/landing component
│   │   │   ├── about/        # About page component
│   │   │   └── contact/      # Contact form component
│   │   ├── app.component.ts   # Root component
│   │   ├── app.routes.ts      # Route definitions
│   │   └── app.config.ts      # App configuration
│   ├── index.html            # Main HTML file
│   ├── main.ts               # App entry point
│   └── styles.css            # Global styles
├── package.json              # Project dependencies
└── angular.json              # Angular CLI configuration
```

## What You've Learned So Far

### 1. **Components**
Components are the building blocks of Angular applications. Each component consists of:
- **TypeScript file (.ts)** - Component class with logic
- **HTML file (.html)** - Component template
- **CSS file (.css)** - Component styles

Example from `hero.component.ts`:
```typescript
@Component({
  selector: 'app-hero',        // HTML tag name
  standalone: true,            // Component can work independently
  imports: [],                 // Other components/modules needed
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  title = 'Welcome to My Angular App';
}
```

### 2. **Data Binding**
Angular provides several ways to bind data:
- **Interpolation**: `{{ title }}` - Shows component property in template
- **Property Binding**: `[property]="value"` - Binds component property to DOM
- **Event Binding**: `(click)="method()"` - Listens to DOM events
- **Two-way Binding**: `[(ngModel)]="property"` - Sync between component and template

Example from `contact.component.html`:
```html
<input [(ngModel)]="name" name="name">  <!-- Two-way binding -->
<button (ngSubmit)="onSubmit()">Send</button>  <!-- Event binding -->
```

### 3. **Structural Directives**
- **\*ngIf**: Conditionally show/hide elements
- **\*ngFor**: Loop through arrays

Example from `about.component.html`:
```html
<div *ngFor="let feature of features">
  <h3>{{ feature.title }}</h3>
</div>
```

### 4. **Routing**
Routing allows navigation between different components (pages).

From `app.routes.ts`:
```typescript
export const routes: Routes = [
  { path: '', component: HeroComponent },        // Home page
  { path: 'about', component: AboutComponent },  // About page
  { path: 'contact', component: ContactComponent }, // Contact page
  { path: '**', redirectTo: '' }                 // Catch-all route
];
```

Navigation in `app.component.html`:
```html
<a routerLink="/about" routerLinkActive="active">About</a>
```

### 5. **Forms**
Angular provides tools to handle form input and validation.

From `contact.component.ts`:
```typescript
export class ContactComponent {
  name = '';
  email = '';
  
  onSubmit() {
    if (this.name && this.email) {
      console.log('Form submitted!');
    }
  }
}
```

## Running Your Project

### Start the development server:
```bash
ng serve
```
Then open http://localhost:4200 in your browser.

### Build for production:
```bash
ng build
```

### Generate a new component:
```bash
ng generate component components/new-component
# or shorter:
ng g c components/new-component
```

## Key Concepts to Explore

### 1. **Services**
Services share data and logic across components.
```typescript
ng generate service services/data
```

### 2. **Dependency Injection**
Angular's way of providing dependencies to components:
```typescript
constructor(private dataService: DataService) {}
```

### 3. **Observables & RxJS**
Handle asynchronous operations and data streams:
```typescript
import { Observable } from 'rxjs';
```

### 4. **HTTP Client**
Make API calls to backend servers:
```typescript
import { HttpClient } from '@angular/common/http';
```

### 5. **Forms**
Template-driven vs. Reactive forms for complex form handling.

### 6. **Pipes**
Transform data in templates:
```html
<p>{{ date | date:'short' }}</p>
<p>{{ amount | currency }}</p>
```

## Next Steps

1. **Modify Components**: Change the content in hero, about, and contact components
2. **Add a Service**: Create a service to manage data
3. **Add HTTP Calls**: Connect to a real API
4. **Style Your App**: Customize the CSS
5. **Deploy**: Host your app on Firebase, Netlify, or Vercel

## Useful Resources

- **Official Docs**: https://angular.dev
- **Angular Tutorial**: https://angular.dev/tutorials
- **Angular CLI**: https://angular.dev/tools/cli
- **RxJS Documentation**: https://rxjs.dev
- **TypeScript**: https://www.typescriptlang.org

## Common Angular Commands

```bash
# Create new component
ng generate component component-name

# Create new service
ng generate service service-name

# Create new module
ng generate module module-name

# Run tests
ng test

# Build and deploy
ng build --configuration production

# Lint code
ng lint
```

Happy Coding! 🚀
