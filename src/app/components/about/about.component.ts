import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  stats = [
    { value: '9+', label: 'YEARS EXPERIENCE' },
    { value: '4', label: 'MAJOR PROJECTS' },
    { value: 'ANGULAR', label: 'SPECIALIST' },
    { value: 'OPEN TO', label: 'RELOCATE' },
  ];
}
