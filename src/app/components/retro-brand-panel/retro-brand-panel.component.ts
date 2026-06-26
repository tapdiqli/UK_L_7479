import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-retro-brand-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './retro-brand-panel.component.html',
  styleUrls: ['./retro-brand-panel.component.css']
})
export class RetroBrandPanelComponent implements OnInit {
  @Input() brandName: string = 'Reelmont Classics';
  @Input() logoUrl: string = 'assets/logo.svg';
  @Input() bonusText: string = '100% Match up to £200 + 50 Free Spins';
  @Input() pros: string[] = ['Fast Withdrawals', '24/7 Support', 'Retro Games Collection'];
  @Input() features: string[] = ['No Wagering', 'Daily Drops', 'VIP Club'];
  @Input() ctaUrl: string = '#';
  
  rating: number = 10;
  starsArray: number[] = [];
  hasHalfStar: boolean = false;
  ratingLabel: string = 'Excellent';

  ngOnInit() {
    this.calculateRating();
  }

  calculateRating() {
    // Start at 10, decrease by 0.1 until 9.5
    // For simplicity in this static component, we'll just set it to 9.8
    this.rating = 9.8;
    
    // Stars logic: <=3 is 5 stars, <=7 is 4.5 stars, else 4 stars
    // Since we only have one card, we'll assume it's position 1 (<=3) -> 5 stars
    const position = 1; 
    let starCount = 4;
    
    if (position <= 3) {
      starCount = 5;
    } else if (position <= 7) {
      starCount = 4.5;
    }
    
    this.hasHalfStar = starCount % 1 !== 0;
    this.starsArray = Array(Math.floor(starCount)).fill(0);
  }
}
