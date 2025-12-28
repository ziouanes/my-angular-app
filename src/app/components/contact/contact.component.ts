import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  submitted = false;

  onSubmit() {
    if (this.name && this.email && this.message) {
      console.log('Form submitted:', {
        name: this.name,
        email: this.email,
        message: this.message
      });
      this.submitted = true;
      this.resetForm();
      setTimeout(() => this.submitted = false, 3000);
    }
  }

  resetForm() {
    this.name = '';
    this.email = '';
    this.message = '';
  }

}
