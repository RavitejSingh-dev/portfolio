import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  stats = [
    { value: '5', label: 'YEARS DEVELOPING' },
    { value: '9', label: 'YEARS AS ANALYST' },
    { value: 'ANGULAR', label: 'CORE STACK' },
    { value: 'OPEN TO', label: 'RELOCATE' },
  ];
}
