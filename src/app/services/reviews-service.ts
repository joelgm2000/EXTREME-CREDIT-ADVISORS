import { Injectable } from '@angular/core';
import { collection, getDocs, addDoc, query, orderBy, Timestamp, onSnapshot } from 'firebase/firestore';
import { Observable } from 'rxjs';
import { FirebaseService } from '../firebase-service';

export interface Review {
  id?: string;
  name: string;
  role: string;
  text: string;
  stars: any;
  date?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ReviewsService {
  
  constructor(private firebaseService: FirebaseService) {}

  getReviews(): Observable<Review[]> {
    return new Observable(observer => {
      const db = this.firebaseService.getFirestore();
      const reviewsRef = collection(db, 'reviews');
      const q = query(reviewsRef, orderBy('date', 'desc'));
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const reviews: Review[] = [];
        snapshot.forEach((doc) => {
          reviews.push({ id: doc.id, ...doc.data() } as Review);
        });
        observer.next(reviews);
      }, (error) => {
        observer.error(error);
      });

      return () => unsubscribe();
    });
  }

  addReview(review: any) {
    const db = this.firebaseService.getFirestore();
    const reviewsRef = collection(db, 'reviews');
    
    const starsArray = Array.isArray(review.stars) 
      ? review.stars 
      : Array(Number(review.stars)).fill(1);

    return addDoc(reviewsRef, {
      name: review.name,
      role: review.role || 'Client',
      text: review.text,
      stars: starsArray,
      date: Timestamp.now()
    });
  }
}