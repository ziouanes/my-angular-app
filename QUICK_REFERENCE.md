# Angular Quick Reference Guide

## Component Template Syntax

### Interpolation
```html
{{ expression }}
{{ title }}
{{ 2 + 2 }}
{{ person.name }}
```

### Property Binding
```html
<img [src]="imageUrl">
<button [disabled]="isDisabled">Click</button>
<div [ngClass]="'active'">Styled</div>
```

### Event Binding
```html
<button (click)="handleClick()">Click Me</button>
<input (keyup)="onKey($event)">
<form (ngSubmit)="submitForm()">
```

### Two-Way Binding (Requires FormsModule)
```html
<input [(ngModel)]="name">
```

## Structural Directives

### \*ngIf
```html
<div *ngIf="isVisible">Shown when true</div>
<div *ngIf="user; else noUser">
  User: {{ user.name }}
</div>
<ng-template #noUser>
  No user logged in
</ng-template>
```

### \*ngFor
```html
<li *ngFor="let item of items">{{ item }}</li>
<li *ngFor="let item of items; let i = index">
  {{ i }}: {{ item }}
</li>
```

### \*ngSwitch
```html
<div [ngSwitch]="color">
  <div *ngSwitchCase="'red'">Red selected</div>
  <div *ngSwitchCase="'blue'">Blue selected</div>
  <div *ngSwitchDefault>Other color</div>
</div>
```

## Component Class

### Basic Component
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-component.html',
  styleUrl: './my-component.css'
})
export class MyComponent {
  // Properties
  name: string = 'John';
  count: number = 0;
  isActive: boolean = true;

  // Methods
  increment() {
    this.count++;
  }

  greet() {
    console.log(`Hello ${this.name}`);
  }
}
```

## Lifecycle Hooks

```typescript
import { OnInit, OnDestroy } from '@angular/core';

export class MyComponent implements OnInit, OnDestroy {
  ngOnInit() {
    // Called after component is initialized
  }

  ngOnDestroy() {
    // Called when component is destroyed
  }
}
```

## Dependency Injection

### Using a Service
```typescript
import { MyService } from './my.service';

export class MyComponent {
  constructor(private myService: MyService) {}

  getData() {
    return this.myService.getData();
  }
}
```

## Services

### Creating a Service
```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'  // Available app-wide
})
export class DataService {
  private data = ['item1', 'item2'];

  getData() {
    return this.data;
  }

  addItem(item: string) {
    this.data.push(item);
  }
}
```

## Routing

### Setup Routes
```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: '**', redirectTo: '' }
];
```

### In App Component
```typescript
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink]
})
export class AppComponent {}
```

### In Template
```html
<a routerLink="/about">About</a>
<a routerLink="/products/123">Product</a>
<router-outlet></router-outlet>
```

## Forms

### Template-Driven Forms
```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule]
})
export class MyForm {
  name = '';
  email = '';

  onSubmit() {
    console.log(this.name, this.email);
  }
}
```

```html
<form (ngSubmit)="onSubmit()">
  <input [(ngModel)]="name" name="name" required>
  <input [(ngModel)]="email" name="email" type="email">
  <button type="submit">Submit</button>
</form>
```

### Reactive Forms
```typescript
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

export class MyForm {
  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]]
  });

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    console.log(this.form.value);
  }
}
```

## HTTP Requests

```typescript
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get('/api/users');
  }

  createUser(user: any) {
    return this.http.post('/api/users', user);
  }

  updateUser(id: number, user: any) {
    return this.http.put(`/api/users/${id}`, user);
  }

  deleteUser(id: number) {
    return this.http.delete(`/api/users/${id}`);
  }
}
```

## Built-in Pipes

```html
<!-- String -->
{{ text | uppercase }}
{{ text | lowercase }}
{{ text | titlecase }}

<!-- Numbers -->
{{ price | number:'1.2-2' }}
{{ price | currency }}
{{ value | percent }}

<!-- Dates -->
{{ date | date:'short' }}
{{ date | date:'long' }}

<!-- Objects -->
{{ user | json }}
```

## Common Imports

```typescript
// Angular Core
import { Component, Input, Output } from '@angular/core';
import { Injectable } from '@angular/core';

// Routing
import { Router, ActivatedRoute } from '@angular/router';

// Forms
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';

// HTTP
import { HttpClient, HttpHeaders } from '@angular/common/http';

// RxJS
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { map, filter, switchMap } from 'rxjs/operators';

// Common
import { CommonModule } from '@angular/common';
```

## Decorators

```typescript
// Input - Pass data INTO component
@Input() name: string = '';

// Output - Send events OUT of component
@Output() onClose = new EventEmitter<void>();

// ViewChild - Access template element
@ViewChild('myInput') input!: ElementRef;

// HostListener - Listen to events
@HostListener('click')
onClick() {}
```

## Common Patterns

### Using Input/Output
```typescript
// Child Component
@Component({
  selector: 'app-child'
})
export class ChildComponent {
  @Input() data: string = '';
  @Output() action = new EventEmitter<string>();

  emitEvent() {
    this.action.emit('some data');
  }
}

// Parent Template
<app-child [data]="parentData" (action)="onChildEvent($event)"></app-child>
```

### Observable Service
```typescript
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataSubject = new BehaviorSubject<any>(null);
  data$ = this.dataSubject.asObservable();

  updateData(data: any) {
    this.dataSubject.next(data);
  }
}

// Usage in Component
export class MyComponent {
  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.data$.subscribe(data => {
      console.log(data);
    });
  }
}
```

## Quick Tips

✅ Use `commonModule` for \*ngIf, \*ngFor
✅ Always unsubscribe from Observables in ngOnDestroy
✅ Use trackBy in \*ngFor for performance: `*ngFor="let item of items; trackBy: trackByFn"`
✅ Keep components focused (single responsibility)
✅ Use services for shared data
✅ Avoid logic in templates, keep them simple
✅ Use async pipe for Observables: `{{ data$ | async }}`

---

**Remember:** Angular provides tools to build powerful, scalable applications. Start simple and build from there!
