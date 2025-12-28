import { Routes } from '@angular/router';
import { Contact } from './components/contact/contact';
import { Projects } from './components/projects/projects';
import { Home } from './components/home/home';

export const routes: Routes = [ 
     { path: '', component: Home }, 
     {path:'home',component:Home},
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
