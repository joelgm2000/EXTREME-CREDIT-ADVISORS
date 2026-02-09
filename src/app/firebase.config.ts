import { importProvidersFrom } from '@angular/core';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyCOXq6myiGvvnw4DjREs0JPwDV0hAMAh7I",
  authDomain: "extreme-credit-advisors.firebaseapp.com",
  projectId: "extreme-credit-advisors",
  storageBucket: "extreme-credit-advisors.firebasestorage.app",
  messagingSenderId: "363599372222",
  appId: "1:363599372222:web:017a9c1b1cedc84655a3ef",
  measurementId: "G-5KHY7BXHES"
};

export const firebaseProviders = [
  provideFirebaseApp(() => initializeApp(firebaseConfig)),
  provideFirestore(() => getFirestore())
];