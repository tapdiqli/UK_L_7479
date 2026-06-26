import { Component } from '@angular/core';

@Component({
  selector: 'app-features-page',
  standalone: true,
  templateUrl: './features-page.component.html',
  styleUrl: './features-page.component.css'
})
export class FeaturesPageComponent {
  intro = 'Reelmont brings together the strongest UK-licensed operators in one place. Every partner is reviewed against strict criteria so you can compare offers, payouts, and player experience with confidence.';

  highlights = [
    'All partners hold valid UK Gambling Commission licences',
    'Offers updated weekly by our editorial team',
    'Transparent ratings based on real player feedback'
  ];

  advantages = [
    {
      title: 'Curated Selection',
      description: 'We meticulously review and select only the top-tier platforms to ensure you have access to the best entertainment options available online. Our rigorous selection process guarantees quality and reliability across game libraries, software providers, and platform stability.'
    },
    {
      title: 'Exclusive Offers',
      description: 'Gain access to exclusive bonuses and promotions negotiated specifically for Reelmont users. From matched deposits to free spins and loyalty rewards, our partnerships unlock deals you will not find on comparison sites that list every operator without vetting.'
    },
    {
      title: 'Secure Environment',
      description: 'Your safety is our top priority. We only partner with fully licensed and regulated operators who employ SSL encryption, verified payment gateways, and responsible gambling tools including deposit limits, timeouts, and self-exclusion.'
    },
    {
      title: 'Comprehensive Reviews',
      description: 'Read detailed, unbiased reviews covering game selection, RTP transparency, mobile performance, withdrawal speeds, and customer support. Our scoring methodology is published and applied consistently to every brand we feature.'
    },
    {
      title: 'Fast Withdrawals',
      description: 'We prioritise operators with proven payout records. Our reviews highlight average withdrawal times, supported banking methods, and any verification steps so you know what to expect before you deposit.'
    },
    {
      title: 'Mobile-First Experience',
      description: 'Every featured partner is tested on iOS and Android. We evaluate app quality, responsive design, and touch-friendly navigation so you get a seamless experience whether you play on desktop, tablet, or phone.'
    },
    {
      title: '24/7 Player Support',
      description: 'Top-rated brands on Reelmont offer round-the-clock live chat, email, and FAQ resources. We factor response times and resolution quality into our ratings so you are never left waiting when you need help.'
    },
    {
      title: 'Responsible by Design',
      description: 'We only work with operators that provide robust safer gambling tools. Every listing links to BeGambleAware, GamCare, and GAMSTOP resources, and we never promote brands that fail our compliance checks.'
    }
  ];
}
