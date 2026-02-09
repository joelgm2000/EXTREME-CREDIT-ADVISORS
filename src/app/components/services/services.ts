import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Services {
services = [
   
    { 
      title: 'Credit Repair', 
      icon: 'bi bi-shield-check', 
      desc: 'We challenge questionable negative items to boost your score efficiently.' 
    },
    { 
      title: 'Tradelines', 
      icon: 'bi bi-credit-card-2-front', 
      desc: 'Fast-track your credit history by adding seasoned lines.' 
    },
    { 
      title: 'Business Loans', 
      icon: 'bi bi-briefcase-fill', 
      desc: 'Access capital to grow your company with competitive options.' 
    },
    { 
      title: 'Personal Loans', 
      icon: 'bi bi-cash-coin', 
      desc: 'Flexible funding solutions for life\'s major events.' 
    },
    { 
      title: 'Credit Coaching', 
      icon: 'bi bi-person-video3', 
      desc: 'Expert guidance to master financial habits long-term.' 
    },
    { 
      title: 'Settlement Offers', 
      // CAMBIO AQUÍ: Usamos 'bi-piggy-bank-fill' que es muy estable y visual para "ahorro/acuerdos"
      icon: 'bi bi-piggy-bank-fill', 
      desc: 'Professional negotiation to settle debts for less.' 
    }
  ];
}
