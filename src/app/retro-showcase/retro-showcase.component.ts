import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-retro-showcase',
  standalone: true,
  imports: [],
  templateUrl: './retro-showcase.component.html',
  styleUrl: './retro-showcase.component.css'
})
export class RetroShowcaseComponent implements OnInit {
  showcaseTitle = 'Top-Rated UK Casino Offers';
  updatedLabel = '';

  highlights = [
    'Hand-picked partners with standout welcome rewards',
    'Smooth sign-up and fast, reliable cashouts',
    'Independently reviewed for fairness and security'
  ];

  trustBadges = [
    { icon: 'flag', label: 'UK Licensed' },
    { icon: 'shield', label: 'Secure & Trusted' },
    { icon: 'coin', label: 'Fast Withdrawals' }
  ];

  ngOnInit() {
    this.updatedLabel = this.formatUpdatedDate(new Date());
  }

  private formatUpdatedDate(date: Date): string {
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
