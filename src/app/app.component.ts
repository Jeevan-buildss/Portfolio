import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Project {
  title: string;
  type: string;
  description: string;
  stack: string[];
  link?: string;
  github?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  menuOpen = false;
  dark = true;
  activeSection = 'home';
  submitted = false;

  readonly navItems = [
    ['home', 'Home'],
    ['about', 'About'],
    ['experience', 'Experience'],
    ['projects', 'Projects'],
    ['skills', 'Skills'],
    ['education', 'Education'],
    ['contact', 'Contact']
  ];

  readonly projects: Project[] = [
    {
      title: 'Attendance Management System',
      type: 'Enterprise Angular Application',
      description: 'Modular attendance and employee-management application with reusable standalone components, REST integration, data tables, leave workflows and dashboard visualizations.',
      stack: ['Angular 21', 'TypeScript', 'PrimeNG', 'REST APIs'],
      featured: true
    },
    {
      title: 'KP Demo Portal',
      type: 'Dashboard & Analytics',
      description: 'Interactive enterprise portal featuring campaign, transaction and redemption dashboards, date-range filters, API-driven refresh and responsive data visualizations.',
      stack: ['Angular 21', 'PrimeNG', 'Chart.js', 'HttpClient'],
      featured: true
    },
    {
      title: 'E-Commerce Web Application',
      type: 'Live Full-Stack Project',
      description: 'Full-stack commerce platform with authentication, role-based access, product management, shopping cart, order processing and Razorpay payments.',
      stack: ['Python', 'Flask', 'MySQL', 'Razorpay'],
      link: 'https://ecommerce-flask-2dys.onrender.com',
      github: 'https://github.com/jeevan2705/ecommerce-flask',
      featured: true
    },
    {
      title: 'Automated ML Studio',
      type: 'Machine Learning',
      description: 'Interactive ML workflow that automates preprocessing, model training, evaluation and benchmarking, reducing manual experimentation time by 30–50%.',
      stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit']
    },
    {
      title: 'AI Voice Assistant',
      type: 'Full-Stack Web Application',
      description: 'Voice-controlled web application supporting 10+ commands, real-time speech recognition, text-to-speech, web search, maps navigation and time queries.',
      stack: ['Python', 'Flask', 'JavaScript', 'Web Speech API'],
      github: 'https://github.com/jeevan2705/AI-voice-assistant'
    }
  ];

  readonly skillGroups = [
    { title: 'Frontend', items: ['Angular 21', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'PrimeNG', 'Bootstrap', 'Chart.js', 'Standalone Components'] },
    { title: 'Backend', items: ['Python', 'Flask', 'Django', 'FastAPI', 'REST APIs'] },
    { title: 'Data & ML', items: ['MySQL', 'SQL', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib'] },
    { title: 'Engineering', items: ['Git', 'GitHub', 'Postman', 'Angular CLI', 'npm', 'VS Code', 'OOP', 'DSA', 'DBMS'] }
  ];

  readonly timeline = [
    {
      date: '06/2026 — Present',
      role: 'Angular Developer Intern',
      company: 'Sorano Tech',
      description: 'Developing enterprise Angular applications using Angular 21, TypeScript, PrimeNG and REST APIs. Building dashboards, reusable components, data tables, attendance and employee-management modules.'
    },
    {
      date: '2022 — 2026',
      role: 'B.Tech — Computer Science Engineering (AI & ML)',
      company: 'Amrita Sai Institute of Science and Technology',
      description: 'CGPA: 8.21 / 10 · Paritala, Andhra Pradesh'
    }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    const sections = this.navItems.map(([id]) => document.getElementById(id));
    const position = window.scrollY + 180;
    for (const section of sections) {
      if (section && position >= section.offsetTop && position < section.offsetTop + section.offsetHeight) {
        this.activeSection = section.id;
      }
    }
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.menuOpen = false;
  }

  toggleTheme(): void {
    this.dark = !this.dark;
    document.body.classList.toggle('light-mode', !this.dark);
  }

  submitForm(): void {
    this.submitted = true;
  }
}