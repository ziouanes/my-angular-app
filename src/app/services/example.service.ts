import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExampleService {
  // Sample data
  private messages: string[] = [
    'Angular is awesome!',
    'Services help manage data',
    'Dependency injection is powerful',
    'Enjoy building with Angular!'
  ];

  constructor() { }

  // Method to get all messages
  getMessages(): string[] {
    return this.messages;
  }

  // Method to add a new message
  addMessage(message: string): void {
    this.messages.push(message);
  }

  // Method to get a random message
  getRandomMessage(): string {
    const randomIndex = Math.floor(Math.random() * this.messages.length);
    return this.messages[randomIndex];
  }

  // Method to clear all messages
  clearMessages(): void {
    this.messages = [];
  }
}
