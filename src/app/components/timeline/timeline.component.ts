import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimelineEntry {
  company: string;
  role: string;
  period: string;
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
      company: 'Klive Consultancy',
      role: 'Business Analyst & Developer',
      period: 'JAN 2013 — JAN 2019',
      project: 'GST Reform / FinCOLA',
      details: [
        'Built one of India\'s first GST-ready cloud accounting SaaS platforms',
        'Developed comprehensive invoicing, inventory, and financial reporting modules',
        'Managed client requirements and translated business logic into technical specs',
        'Handled end-to-end development lifecycle from analysis to deployment',
      ],
    },
    {
      company: 'Rapidev Pty. Ltd.',
      role: 'Angular Developer',
      period: 'FEB 2019 — NOV 2021',
      project: 'LoveSmart PWA',
      details: [
        'Built world\'s first IQ/EQ filtered dating progressive web application',
        'Implemented real-time chat with Socket.io and push notifications',
        'Developed complex matching algorithms and user profiling system',
        'Achieved full PWA compliance with offline support and installability',
      ],
    },
    {
      company: 'Albiorix Pvt. Ltd.',
      role: 'Senior Angular Developer',
      period: 'DEC 2021 — APR 2022',
      project: 'LetYouKnow',
      details: [
        'Architected multi-brand car sales platform with Angular',
        'Built buyer and seller portal with complex form workflows',
        'Implemented vehicle comparison, filtering, and search features',
        'Delivered responsive UI across desktop and mobile breakpoints',
      ],
    },
    {
      company: 'Reliable PBX Corp',
      role: 'Senior Web Developer',
      period: 'JUN 2022 — PRESENT',
      project: 'RPBX WebApp',
      details: [
        'Building enterprise WebRTC PBX platform with calling, chat, and CRM integrations',
        'Implementing real-time communication using WebRTC and WebSocket',
        'Developing Angular 17 app with NGRX state management and Web Workers',
        'Integrating third-party CRM systems and building custom dashboards',
      ],
    },
  ];

  toggleEntry(index: number) {
    this.expandedIndex.update((current) => (current === index ? null : index));
  }
}
