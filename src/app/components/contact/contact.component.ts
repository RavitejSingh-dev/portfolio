import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  email = environment.ownerEmail;
  linkedinUrl = environment.linkedinUrl;
  linkedinDisplay = 'linkedin.com/in/ravitejsingh';
  currentYear = new Date().getFullYear();
}
