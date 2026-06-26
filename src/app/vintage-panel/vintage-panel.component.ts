import { Component, Input, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { calculateRating, calculateStars } from '../utils/rating.util';

@Component({
  selector: 'app-vintage-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vintage-panel.component.html',
  styleUrl: './vintage-panel.component.css'
})
export class VintagePanelComponent implements OnInit, OnDestroy {
  @Input() brandName = 'Reelmont';
  @Input() brandLogo = 'assets/reelmont-logo.svg';
  @Input() bonusText = 'Sign up today and receive a classic retro theme pack!';
  @Input() partnerUrl = 'https://out.com/offer';
  @Input() cardIndex = 0;

  rating = 10.0;
  stars = 5;
  linkUrl = this.partnerUrl;

  private readonly platformId = inject(PLATFORM_ID);
  private ratingInterval: ReturnType<typeof setInterval> | null = null;
  private resizeListener: (() => void) | null = null;
  private targetRating = 9.5;
  private isMobile = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.updateViewportRating();
    this.rating = 10.0;
    this.animateRating();
    this.updateLinkUrl();

    if (isPlatformBrowser(this.platformId)) {
      this.resizeListener = () => this.updateViewportRating(true);
      window.addEventListener('resize', this.resizeListener);
    }
  }

  ngOnDestroy() {
    this.clearRatingInterval();
    if (this.resizeListener && isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  get order(): number {
    return this.cardIndex + 1;
  }

  private updateViewportRating(reanimate = false) {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile = window.matchMedia('(max-width: 767px)').matches;
    }

    this.targetRating = calculateRating(this.order, this.isMobile);
    this.stars = calculateStars(this.order);

    if (reanimate) {
      this.clearRatingInterval();
      if (this.rating < this.targetRating) {
        this.rating = 10.0;
      }
      this.animateRating();
    }
  }

  private animateRating() {
    this.clearRatingInterval();
    this.ratingInterval = setInterval(() => {
      if (this.rating > this.targetRating) {
        this.rating = Number((this.rating - 0.1).toFixed(1));
      } else if (this.ratingInterval) {
        clearInterval(this.ratingInterval);
        this.ratingInterval = null;
      }
    }, 100);
  }

  private clearRatingInterval() {
    if (this.ratingInterval) {
      clearInterval(this.ratingInterval);
      this.ratingInterval = null;
    }
  }

  getStarArray(): number[] {
    const fullStars = Math.floor(this.stars);
    const hasHalfStar = this.stars % 1 !== 0;
    const starArray = Array(fullStars).fill(1);
    if (hasHalfStar) {
      starArray.push(0.5);
    }
    const emptyStars = 5 - starArray.length;
    for (let i = 0; i < emptyStars; i++) {
      starArray.push(0);
    }
    return starArray;
  }

  private updateLinkUrl() {
    this.route.queryParams.subscribe(params => {
      const gclid = params['gclid'];
      if (gclid) {
        this.linkUrl = this.partnerUrl + gclid;
      } else {
        this.linkUrl = this.partnerUrl;
      }
    });
  }
}
