import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewsMarquee } from './reviews-marquee';

describe('ReviewsMarquee', () => {
  let component: ReviewsMarquee;
  let fixture: ComponentFixture<ReviewsMarquee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewsMarquee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewsMarquee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
