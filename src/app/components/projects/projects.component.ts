import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  company: string;
  period: string;
  description: string;
  techStack: string[];
  url: string | null;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      name: 'RPBX WebApp',
      company: 'Reliable PBX Corp',
      period: '2022 — PRESENT',
      description:
        'Enterprise WebRTC PBX platform with calling, chat, CRM integrations, and real-time communication capabilities.',
      techStack: ['Angular 17', 'WebRTC', 'NGRX', 'Socket.io', 'Web Workers'],
      url: 'https://app.reliablepbx.com/desktop-app/#/login',
    },
    {
      name: 'LetYouKnow',
      company: 'Albiorix',
      period: '2021 — 2022',
      description:
        'Multi-brand car sales Angular platform with comprehensive buyer and seller portals for vehicle discovery and transactions.',
      techStack: ['Angular', 'Bootstrap', 'Reactive Forms', 'REST API'],
      url: 'https://www.letyouknow.com/vehicle/ucd/vehiclecriteria',
    },
    {
      name: 'LoveSmart',
      company: 'Rapidev',
      period: '2019 — 2021',
      description:
        "World's first IQ/EQ filtered dating progressive web app with real-time chat and intelligent matching.",
      techStack: ['Angular', 'PWA', 'Socket.io', 'Ionic'],
      url: null,
    },
    {
      name: 'FinCOLA',
      company: 'Klive Consultancy',
      period: '2017 — 2019',
      description:
        "One of India's first GST-ready cloud accounting SaaS with invoicing, inventory, and financial reporting.",
      techStack: ['Angular', 'Node.js', 'MySQL', 'Bootstrap'],
      url: 'http://fincola.com',
    },
  ];
}
