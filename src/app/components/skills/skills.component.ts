import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  color: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'ANGULAR',
      color: '#ff4500',
      skills: [
        { name: 'Angular 2–17', level: 95 },
        { name: 'Angular Material', level: 90 },
        { name: 'Ionic', level: 80 },
        { name: 'Bootstrap', level: 85 },
        { name: 'Syncfusion', level: 80 },
        { name: 'Socket.io', level: 75 },
        { name: 'PWA', level: 85 },
        { name: 'NGRX', level: 80 },
        { name: 'Reactive Forms', level: 90 },
        { name: 'Web Workers', level: 70 },
      ],
    },
    {
      title: 'NODE.JS',
      color: '#39ff14',
      skills: [
        { name: 'Express', level: 80 },
        { name: 'MySQL Integration', level: 75 },
        { name: 'CORS', level: 85 },
        { name: 'Middleware', level: 80 },
        { name: 'Error Handling', level: 85 },
      ],
    },
    {
      title: 'MYSQL',
      color: '#00e5cc',
      skills: [
        { name: 'SQL Queries', level: 85 },
        { name: 'Table Design', level: 80 },
        { name: 'Indexes', level: 75 },
      ],
    },
    {
      title: 'DEVOPS',
      color: '#ff006e',
      skills: [
        { name: 'GitLab', level: 85 },
        { name: 'Bitbucket', level: 80 },
        { name: 'CI/CD', level: 75 },
        { name: 'Kanban', level: 85 },
        { name: 'Code Review', level: 90 },
      ],
    },
  ];
}
