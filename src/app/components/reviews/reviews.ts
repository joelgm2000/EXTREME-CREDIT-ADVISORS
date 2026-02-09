import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ReviewsService } from '../../services/reviews-service';
import { Alert } from '../../services/alert';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [ReviewsService],
  templateUrl: './reviews.html',
  styleUrls: ['./reviews.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Reviews implements OnInit {

  newReview = { name: '', role: '', text: '', stars: 5 };
  reviews$!: Observable<any[]>;
  isReviewPage = true;

  constructor(
    private reviewsService: ReviewsService,
    private alert: Alert // Inyectas tu servicio de alertas
  ) {}

  ngOnInit() {
    this.reviews$ = this.reviewsService.getReviews();
  }

  async submitReview() {
    if (!this.newReview.name || !this.newReview.text) {
      this.alert.show('Por favor, completa los campos requeridos.');
      return;
    }

    try {
      await this.reviewsService.addReview(this.newReview);
      this.newReview = { name: '', role: '', text: '', stars: 5 }; // Limpiar el formulario
      this.alert.show('¡Reseña enviada con éxito!');
    } catch (error) {
      console.error('Error al guardar la reseña:', error);
      this.alert.show('Error al guardar la reseña.');
    }
  }
}
