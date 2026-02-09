export interface Review {
  id?: string;
  name: string;
  role: string;
  text: string;
  stars: number[]; // Array de números para las estrellas [1,1,1,1,1]
  date?: any;      // Fecha de Firebase
}