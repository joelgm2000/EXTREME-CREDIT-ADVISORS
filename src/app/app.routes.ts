import { Routes } from '@angular/router';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { Contact } from './components/contact/contact';
import { Faq } from './components/faq/faq';
// ¡IMPORTANTE: AQUÍ NO IMPORTAMOS REVIEWS!

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Hero, title: 'Home - EXTREME CREDIT ADVISORS' },
    { path: 'services', component: Services, title: 'Services - EXTREME CREDIT ADVISORS' },
    
    // LAZY LOADING (Esto evita el error de Firebase)
    { 
      path: 'reviews', 
      loadComponent: () => import('./components/reviews/reviews').then(m => m.Reviews),
      title: 'Reviews - EXTREME CREDIT ADVISORS' 
    },

    { path: 'contact', component: Contact, title: 'Contact - EXTREME CREDIT ADVISORS' },
    { path: 'faq', component: Faq, title: 'FAQ - EXTREME CREDIT ADVISORS' },

    { path: '**', redirectTo: '/home' }
];