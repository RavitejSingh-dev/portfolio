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
      company: 'Rapidev',
      period: '2024 — PRESENT',
      description:
        'WebRTC PBX platform with calling, chat, CRM integrations and real-time communication.',
      techStack: ['Angular', 'TypeScript', 'WebRTC', 'NgRx', 'Socket.io', 'Web Workers'],
      url: 'https://app.reliablepbx.com/desktop-app/#/login',
    },
    {
      name: 'LetYouKnow',
      company: 'Albiorix',
      period: '2021 — 2022',
      description:
        'US multi-brand new and used car sales site with separate buyer and seller portals. Angular Material UI, Reactive Forms, recursive vehicle-inventory data and a stepper-driven workflow.',
      techStack: ['Angular', 'Angular Material', 'Reactive Forms', 'NgRx', 'PWA'],
      url: 'https://www.letyouknow.com/vehicle/ucd/vehiclecriteria',
    },
    {
      name: 'LoveSmart',
      company: 'Rapidev',
      period: '2024 — PRESENT',
      description:
        'IQ/EQ-filtered dating progressive web app with real-time chat and intelligent matching.',
      techStack: ['Angular', 'PWA', 'Socket.io', 'Ionic'],
      url: null,
    },
    {
      name: 'FinCOLA',
      company: 'Klive Consultancy',
      period: '2013 — 2021',
      description:
        'GST-ready cloud accounting SaaS with invoicing, inventory and financial reporting. As business analyst: GST requirements, UAT on new releases and staff training.',
      techStack: ['GST', 'Requirements', 'UAT', 'Training'],
      url: 'http://fincola.com',
    },
  ];
}
