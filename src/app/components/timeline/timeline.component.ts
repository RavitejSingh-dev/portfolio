import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimelineEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  project: string;
  details: string[];
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
})
export class TimelineComponent {
  expandedIndex = signal<number | null>(null);

  entries: TimelineEntry[] = [
    {
      company: 'Klive Consultancy Pvt. Ltd.',
      role: 'Business Analyst',
      period: 'JAN 2013 — DEC 2021',
      location: 'NEW DELHI, IN',
      project: 'GST compliance / FinCOLA',
      details: [
        "Identified and documented business requirements arising from India's GST changes",
        'Performed user acceptance testing on new releases',
        'Trained interns on new accounting software',
      ],
    },
    {
      company: 'Albiorix Technology Pvt. Ltd.',
      role: 'Software Engineer',
      period: 'DEC 2021 — APR 2022',
      location: 'AHMEDABAD, IN',
      project: 'LetYouKnow',
      details: [
        'Angular developer on LetYouKnow, a US multi-brand new and used car sales site with separate buyer and seller portals',
        'Built the Angular Material UI with Reactive Forms for data entry and CRUD for database management',
        'Handled the complex vehicle-inventory data structure using recursion and simplified the user workflow with Material stepper',
        'Delivered progressive web app features; worked with NgRx for state management',
      ],
    },
    {
      company: 'Prishusoft',
      role: 'Software Engineer',
      period: 'JUL 2022 — SEP 2023',
      location: 'AHMEDABAD, IN // REMOTE + ON-SITE',
      project: 'Client projects',
      details: [
        'Developed and maintained front-end features in Angular and JavaScript for client projects',
        'Worked remotely for extended periods, delivering to the Ahmedabad-based team',
      ],
    },
    {
      company: 'Rapidev Pty. Ltd.',
      role: 'Software Developer',
      period: 'JAN 2024 — PRESENT',
      location: 'CANBERRA, ACT // HYBRID',
      project: 'RPBX WebApp / LoveSmart',
      details: [
        'Develop and maintain web applications using Angular (TypeScript), JavaScript and Node.js',
        'RPBX WebApp: WebRTC PBX platform with calling, chat and CRM integrations, using NgRx and Web Workers',
        'LoveSmart: IQ/EQ-filtered dating progressive web app with real-time chat and push notifications',
      ],
    },
  ];

  toggleEntry(index: number) {
    this.expandedIndex.update((current) => (current === index ? null : index));
  }
}
