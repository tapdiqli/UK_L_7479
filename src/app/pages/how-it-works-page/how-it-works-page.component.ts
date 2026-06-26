import { Component } from '@angular/core';

@Component({
  selector: 'app-how-it-works-page',
  standalone: true,
  templateUrl: './how-it-works-page.component.html',
  styleUrl: './how-it-works-page.component.css'
})
export class HowItWorksPageComponent {
  intro = 'Getting started with Reelmont takes minutes. We guide you from discovery to your first session with a clear, transparent process — no hidden steps, no confusing redirects.';

  steps = [
    {
      title: '1. Explore Options',
      description: 'Browse our ranked list of UK-licensed partners on the homepage. Each brand card shows the current welcome offer, our independent rating, and star score so you can compare at a glance.',
      details: ['Filter by bonus type or payout speed', 'Read full reviews before you commit', 'Check licence and security badges']
    },
    {
      title: '2. Choose Your Favourite',
      description: 'Select the operator that best matches your preferences — whether you prioritise game variety, fast withdrawals, or the biggest welcome package. Click "Claim Offer Now" to visit the partner site securely.',
      details: ['Offers are verified before listing', 'Your click is tracked for accurate attribution', 'No account needed on Reelmont itself']
    },
    {
      title: '3. Register & Verify',
      description: 'Complete the partner\'s quick sign-up form with your details. UK operators require age and identity verification under Gambling Commission rules — this protects you and enables faster withdrawals later.',
      details: ['Must be 18 or over with a UK address', 'Have ID ready for one-time verification', 'Set deposit limits during registration']
    },
    {
      title: '4. Claim Your Bonus',
      description: 'Follow the partner\'s instructions to activate your welcome offer. This may involve opting in on the promotions page, entering a bonus code, or making a qualifying first deposit.',
      details: ['Read wagering requirements before depositing', 'Check game contribution percentages', 'Note any time limits on the offer']
    },
    {
      title: '5. Play Responsibly',
      description: 'Enjoy your experience and use the operator\'s safer gambling tools throughout. If you ever need a break, GAMSTOP self-exclusion and our linked support organisations are always available.',
      details: ['Set session and loss limits early', 'Never chase losses', 'Contact GamCare if gambling stops being fun']
    }
  ];

  afterSteps = [
    {
      title: 'Need Help Choosing?',
      text: 'Our FAQ page covers common questions about bonuses, payments, and account security. You can also return to the homepage anytime to see the latest ranked offers.'
    },
    {
      title: 'Offers Change Regularly',
      text: 'Welcome packages are updated frequently. The date on our homepage hero shows when rankings were last refreshed — always confirm terms on the operator site before depositing.'
    }
  ];
}
