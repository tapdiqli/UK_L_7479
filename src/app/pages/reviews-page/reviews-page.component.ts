import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews-page',
  standalone: true,
  templateUrl: './reviews-page.component.html',
  styleUrl: './reviews-page.component.css'
})
export class ReviewsPageComponent {
  intro = 'Real feedback from Reelmont users across the UK. We publish verified reviews to help you understand what it is like to use our platform and the operators we recommend.';

  stats = [
    { label: 'Average Rating', value: '4.8/5' },
    { label: 'Verified Reviews', value: '1,200+' },
    { label: 'Would Recommend', value: '94%' }
  ];

  reviews = [
    {
      name: 'Alex J.',
      location: 'Manchester',
      rating: 5,
      date: 'March 2026',
      text: 'Reelmont has completely transformed my online experience. The platform is incredibly intuitive, and the exclusive offers are unbeatable. I found a welcome bonus I had not seen anywhere else and the withdrawal was processed within 24 hours.'
    },
    {
      name: 'Sarah M.',
      location: 'London',
      rating: 5,
      date: 'February 2026',
      text: 'I was blown away by the level of detail in the reviews. Everything from payment methods to customer support wait times was accurate. The customer support team at my chosen operator was also exceptionally responsive when I had a verification question.'
    },
    {
      name: 'David K.',
      location: 'Birmingham',
      rating: 4,
      date: 'January 2026',
      text: 'Great platform with a fantastic selection of options. The dark and gold design is clean and easy to navigate. Took off one star only because I wanted more filter options, but I will definitely keep using Reelmont to check new offers.'
    },
    {
      name: 'Emma R.',
      location: 'Leeds',
      rating: 5,
      date: 'March 2026',
      text: 'As someone new to online gaming, I appreciated how clearly Reelmont explains each offer. The responsible gambling section gave me confidence that the site takes player welfare seriously. Signed up through a featured partner and the process was smooth.'
    },
    {
      name: 'James T.',
      location: 'Glasgow',
      rating: 5,
      date: 'February 2026',
      text: 'Fast, honest, and no nonsense. Ratings match what I experienced on the operator site. The bonus terms were exactly as described and I had no issues claiming my welcome package. Highly recommend checking here before signing up anywhere.'
    },
    {
      name: 'Priya S.',
      location: 'Bristol',
      rating: 4,
      date: 'January 2026',
      text: 'Solid comparison site with genuinely useful information. I compared two brands side by side on the homepage and picked the one with faster payouts. Mobile layout works well too. Would love to see even more operators added over time.'
    }
  ];
}
