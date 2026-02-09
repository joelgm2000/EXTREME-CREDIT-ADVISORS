import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCOXq6myiGvvnw4DjREs0JPwDV0hAMAh7I",
  authDomain: "extreme-credit-advisors.firebaseapp.com",
  projectId: "extreme-credit-advisors",
  storageBucket: "extreme-credit-advisors.firebasestorage.app",
  messagingSenderId: "363599372222",
  appId: "1:363599372222:web:017a9c1b1cedc84655a3ef",
  measurementId: "G-5KHY7BXHES"
};

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private db: Firestore;

  constructor() {
    const app = initializeApp(firebaseConfig);
    this.db = getFirestore(app);
  }

  getFirestore(): Firestore {
    return this.db;
  }
}