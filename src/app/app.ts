import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterOutlet, Router, NavigationEnd } from '@angular/router'; 
import { Navbar } from './components/navbar/navbar';
import { GlobalAlert } from './components/ui/global-alert/global-alert';
import { ReviewsMarquee } from './components/reviews-marquee/reviews-marquee'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navbar, GlobalAlert, ReviewsMarquee], 
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  showMarquee = true;

  constructor(private router: Router) {}

 ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
    
        window.scrollTo(0, 0);

  
        this.showMarquee = !event.url.includes('/reviews');
      }
    });
  }
}