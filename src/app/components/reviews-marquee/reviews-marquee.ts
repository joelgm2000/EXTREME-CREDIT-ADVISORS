import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { Observable, of } from 'rxjs';
import { FirebaseService } from '../../firebase-service';

export interface Review {
  id?: string;
  name: string;
  role: string;
  text: string;
  stars: any;
  date?: any;
}

@Component({
  selector: 'app-reviews-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews-marquee.html',
  styleUrls: ['./reviews-marquee.scss'], 
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewsMarquee implements OnInit {
  reviews$!: Observable<Review[]>;

  constructor(private firebaseService: FirebaseService) {}

  ngOnInit() {
    try {
      this.reviews$ = new Observable(observer => {
        const db = this.firebaseService.getFirestore();
        const reviewsCollection = collection(db, 'reviews');
        const q = query(reviewsCollection, orderBy('date', 'desc'), limit(10));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
          const reviews: Review[] = [];
          snapshot.forEach((doc) => {
            reviews.push({ id: doc.id, ...doc.data() } as Review);
          });
          observer.next(reviews);
        }, (error) => {
          console.error('Error loading reviews:', error);
          observer.error(error);
        });

        return () => unsubscribe();
      });
    } catch (e) {
      console.error('Error loading reviews:', e);
      this.reviews$ = of([]);
    }
  }
}