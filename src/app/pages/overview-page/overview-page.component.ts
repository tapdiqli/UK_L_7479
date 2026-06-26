import { Component } from '@angular/core';
import { RetroShowcaseComponent } from '../../retro-showcase/retro-showcase.component';
import { VintagePanelComponent } from '../../vintage-panel/vintage-panel.component';

interface FeaturedPartner {
  brandName: string;
  brandLogo: string;
  bonusText: string;
  partnerUrl: string;
}

@Component({
  selector: 'app-overview-page',
  standalone: true,
  imports: [RetroShowcaseComponent, VintagePanelComponent],
  templateUrl: './overview-page.component.html',
  styleUrl: './overview-page.component.css'
})
export class OverviewPageComponent {
  partners: FeaturedPartner[] = [
    {
      brandName: 'Lottogo',
      brandLogo: 'assets/partners/lottogo.png',
      bonusText: '100% Up to £200 Bonus + 120 Free Spins',
      partnerUrl: 'https://www.lottogo.com/'
    },
    {
      brandName: 'Midnite',
      brandLogo: 'assets/partners/midnite.png',
      bonusText: 'Bet £20 Get 150 Free Spins',
      partnerUrl: 'https://www.midnite.com/'
    },
    {
      brandName: 'NY Spins',
      brandLogo: 'assets/partners/nyspins.png',
      bonusText: 'Deposit £25 Get Up to 140 Free Spins',
      partnerUrl: 'https://www.nyspins.com/en/login'
    },
    {
      brandName: 'Betfred',
      brandLogo: 'assets/partners/betfred.png',
      bonusText: 'Stake £10 Get 200 Free Spins - No Wagering!',
      partnerUrl: 'https://www.betfred.com/'
    }
  ];

  advantages = [
    {
      title: 'Curated Selection',
      description: 'We meticulously review and select only the top-tier platforms to ensure you have access to the best entertainment options available online. Our rigorous selection process guarantees quality and reliability.'
    },
    {
      title: 'Exclusive Offers',
      description: 'Gain access to exclusive bonuses and promotions negotiated specifically for our users. Maximize your value with our unique partnerships and special deals that you won\'t find anywhere else.'
    },
    {
      title: 'Secure Environment',
      description: 'Your safety is our top priority. We only partner with fully licensed and regulated operators who employ the latest encryption technologies to protect your personal and financial data.'
    },
    {
      title: 'Comprehensive Reviews',
      description: 'Read detailed, unbiased reviews of each platform, covering everything from game selection and software providers to payment methods and customer support responsiveness.'
    }
  ];

  steps = [
    {
      title: '1. Explore Options',
      description: 'Browse through our carefully curated list of top-rated partners and discover the best offers available.'
    },
    {
      title: '2. Choose Your Favorite',
      description: 'Select the partner that best fits your preferences and click to claim their exclusive welcome bonus.'
    },
    {
      title: '3. Register & Play',
      description: 'Complete the quick registration process on the partner site and start enjoying your premium entertainment experience.'
    }
  ];

  reviews = [
    {
      name: 'Alex J.',
      rating: 5,
      text: 'Reelmont has completely transformed my online experience. The platform is incredibly intuitive, and the exclusive offers are unbeatable. Highly recommended!'
    },
    {
      name: 'Sarah M.',
      rating: 5,
      text: 'I was blown away by the level of detail and the quality of the recommendations provided. The customer support team is also exceptionally responsive and helpful.'
    },
    {
      name: 'David K.',
      rating: 4,
      text: 'Great platform with a fantastic selection of options. The brutalist design is a unique touch that really sets it apart from the competition. Will definitely keep using it.'
    }
  ];

  faqs = [
    {
      question: 'What is Reelmont?',
      answer: 'Reelmont is a premier online platform offering a curated selection of top-tier entertainment options. We provide our users with detailed insights, exclusive offers, and a secure environment to enjoy their favorite activities.'
    },
    {
      question: 'How do I claim the welcome offer?',
      answer: 'Claiming your welcome offer is simple. Just click on the "Claim Offer Now" button on our featured brand card, register a new account, and follow the instructions provided by our partner to activate your bonus.'
    },
    {
      question: 'Is my personal information secure?',
      answer: 'Absolutely. We prioritize your privacy and security. Our platform uses advanced encryption technologies to ensure that all your personal and financial information is kept safe and confidential at all times.'
    },
    {
      question: 'What payment methods are supported?',
      answer: 'Our partners support a wide range of payment methods including major credit/debit cards, e-wallets like PayPal and Skrill, and direct bank transfers. Please check the specific partner site for a complete list of accepted payment options.'
    },
    {
      question: 'Are there any wagering requirements?',
      answer: 'Wagering requirements vary depending on the specific offer and partner. We recommend carefully reading the terms and conditions associated with each bonus before claiming it to ensure you understand the requirements.'
    }
  ];
}
