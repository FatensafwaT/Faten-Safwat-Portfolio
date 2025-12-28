import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  github: string;
  demo?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  private projects: Project[] = [
    {
      id: 1,
      title: 'E-commerce App',
      description: 'Angular project with products, cart functionality, and detail pages.',
      image: 'assets/images/ecommerce.jpg',
      github: 'https://github.com/FatensafwaT/angular-ecommerce-app',
      demo: 'https://splendorous-mooncake-3120b1.netlify.app/'
    },
   
  ];

  constructor() { }

  
  getProjects(): Observable<Project[]> {
    return of(this.projects);
  }


  getProjectById(id: number): Observable<Project | undefined> {
    const project = this.projects.find(p => p.id === id);
    return of(project);
  }
}
