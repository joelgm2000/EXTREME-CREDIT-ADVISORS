import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router';
interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true, // Asegurar que sea standalone
  imports: [CommonModule, RouterModule],
  templateUrl: './faq.html',
  styleUrls: ['./faq.scss'], 
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Faq {

  // 3. Todos los elementos inician en 'isOpen: false'
  faqs: FaqItem[] = [
    {
      question: "What is Extreme Credit Advisors?",
      answer: "We are a company specializing in credit consulting and repair. We help people improve their credit history and recover financial opportunities.",
      isOpen: false 
    },
    {
      question: "What services do you offer?",
      answer: "We offer credit analysis, bureau disputes, financial guidance, and support throughout the entire credit improvement process.",
      isOpen: false
    },
    {
      question: "How soon can I see results?",
      answer: "Every case is different, but many clients start seeing changes within the first 30 to 60 days.",
      isOpen: false
    },
    {
      question: "Is the result guaranteed?",
      answer: "Yes. Our commitment is to work on your case strategically and consistently until we achieve real improvements in your credit history. At Extreme Credit Advisors, we focus on results, which is why we accompany you from start to finish.",
      isOpen: false
    },
    {
      question: "Is my information secure?",
      answer: "Yes. We handle all data with absolute confidentiality and under strict security standards.",
      isOpen: false
    },
    {
      question: "Who can use the service?",
      answer: "Anyone looking to improve their credit, whether to buy a home, a car, start a business, or simply achieve financial stability.",
      isOpen: false
    },
    {
      question: "How do I start the process?",
      answer: "You simply need to contact us via WhatsApp, social media, or our web form to schedule your initial evaluation.",
      isOpen: false
    },
    {
      question: "Do you offer support in Spanish?",
      answer: "Yes, we provide bilingual support (English and Spanish) for our clients' convenience.",
      isOpen: false
    },
    {
      question: "Why shouldn't I do it myself?",
      answer: "We know the system, the laws (FCRA), and the processes inside out. We save you time, prevent errors, and avoid the frustration of dealing with bureaus directly.",
      isOpen: false
    },
    {
      question: "Why trust Extreme Credit Advisors?",
      answer: "Because we work with transparency, genuine support, and results that speak for themselves.",
      isOpen: false
    }
  ];

  toggle(index: number) {
    this.faqs.forEach((item, i) => {
      if (i === index) {
        // Invierte el estado del clickeado
        item.isOpen = !item.isOpen;
      } else {
        // Cierra todos los demás
        item.isOpen = false;
      }
    });
  }
}