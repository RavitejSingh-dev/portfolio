import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  title: string;
  color: string;
  skills: string[];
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
      title: 'FRONT-END',
      color: '#ff4500',
      skills: [
        'Angular',
        'Angular CLI',
        'Angular Material',
        'NgRx',
        'Reactive Forms',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'PWA',
        'Ionic',
        'Bootstrap',
        'Syncfusion',
        'Web Workers',
      ],
    },
    {
      title: 'BACK-END & REAL-TIME',
      color: '#39ff14',
      skills: ['Node.js', 'Express', 'REST APIs', 'CRUD data management', 'MySQL', 'WebRTC', 'Socket.io'],
    },
    {
      title: 'TOOLING & DELIVERY',
      color: '#00e5cc',
      skills: ['Git', 'GitLab', 'Bitbucket', 'CI/CD', 'Kanban', 'Code review'],
    },
    {
      title: 'ANALYSIS',
      color: '#ff006e',
      skills: [
        'Requirements gathering',
        'User acceptance testing (UAT)',
        'GST & accounting process change',
        'Staff training',
      ],
    },
  ];
}
