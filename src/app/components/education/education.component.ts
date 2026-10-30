import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Qualification {
  degree: string;
  institution: string;
  campus: string;
  period: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  education: Qualification[] = [
    {
      degree: 'Bachelor of Technology — Information Technology',
      institution: 'Punjab Technical University',
      campus: 'Guru Gobind Singh College of Modern Technology, Kharar (Mohali), Punjab',
      period: '2007 — 2012',
    },
  ];
}
