import { Component, signal } from '@angular/core';
import { RouterOutlet ,Router , NavigationEnd } from '@angular/router';
import { Sidebar } from './shared/sidebar/sidebar';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, Sidebar , CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 protected readonly title = signal('p-r-m-ui');
  sidebarUnfolded: boolean = true;

  showLoginContainer = signal(true);

  constructor(private router: Router) {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      if (event.urlAfterRedirects.includes('/login')) {
        this.showLoginContainer.set(false); 
      } else {
        this.showLoginContainer.set(true); 
      }
    });
  }
}

