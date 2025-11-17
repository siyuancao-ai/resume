import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog.html',
  providers: []
})
export class Blog {
  blogPosts = [
    { id: 1, title: 'Getting Started with Angular 17', date: '2025-11-01', author: 'John Doe', content: 'Angular 17 introduces several new features...' },
    { id: 2, title: 'Understanding Angular Signals', date: '2025-10-15', author: 'John Doe', content: 'Angular Signals are a new reactivity system...' },
    { id: 3, title: 'Building Responsive UIs with Angular', date: '2025-09-20', author: 'John Doe', content: 'Learn how to build responsive UIs with Angular...' },
  ];
}