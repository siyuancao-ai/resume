import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project.html',
  styleUrl: './project.scss',
})
export class Project {
  projects = [
    { id: 1, name: 'Angular 17 Blog App', description: 'A modern blog application built with Angular 17', technology: 'Angular 17, TypeScript, SCSS', liveDemo: '#', sourceCode: '#' },
    { id: 2, name: 'E-commerce Platform', description: 'A fully functional e-commerce platform', technology: 'Angular, Node.js, MongoDB', liveDemo: '#', sourceCode: '#' },
    { id: 3, name: 'Weather Application', description: 'A weather application with real-time updates', technology: 'Angular, OpenWeatherMap API', liveDemo: '#', sourceCode: '#' },
    { id: 4, name: 'Task Management System', description: 'A task management system with user authentication', technology: 'Angular, Firebase', liveDemo: '#', sourceCode: '#' },
  ];
}
