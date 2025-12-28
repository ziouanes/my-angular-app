import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  features = [
    { title: 'Components', description: 'Reusable building blocks of Angular apps' },
    { title: 'Services', description: 'Shared data and logic across components' },
    { title: 'Routing', description: 'Navigate between different views' },
    { title: 'Forms', description: 'Handle user input and validation' },
    { title: 'HTTP Client', description: 'Make API calls to backend servers' },
    { title: 'Observables', description: 'Handle asynchronous data streams' }
  ];

}
