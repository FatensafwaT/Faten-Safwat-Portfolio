import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Footer } from "./components/footer/footer";
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Home } from './components/home/home';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    Navbar,
    Footer, RouterLink, Projects,
    Contact,Home],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
