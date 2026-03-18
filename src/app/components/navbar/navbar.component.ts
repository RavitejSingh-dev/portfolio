import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  activeSection = signal('hero');

  navLinks = [
    { label: 'ABOUT', target: 'about' },
    { label: 'SKILLS', target: 'skills' },
    { label: 'CAREER', target: 'timeline' },
    { label: 'PROJECTS', target: 'projects' },
    { label: 'CONTACT', target: 'contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  scrollTo(target: string) {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    this.mobileMenuOpen.set(false);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update((v) => !v);
  }

  setActiveSection(sectionId: string) {
    this.activeSection.set(sectionId);
  }
}
