import { Component } from '@angular/core';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.css'
})
export class FaqPageComponent {
  intro = 'Find answers to the most common questions about Reelmont, our partner offers, and how we keep your experience safe and transparent.';

  faqs = [
    {
      question: 'What is Reelmont?',
      answer: 'Reelmont is a UK-focused comparison platform that ranks licensed online gaming operators. We provide independent ratings, detailed reviews, and exclusive welcome offers negotiated with our partner brands. We do not operate gambling services ourselves — we help you make informed choices.'
    },
    {
      question: 'How do I claim a welcome offer?',
      answer: 'Click "Claim Offer Now" on any brand card on our homepage. You will be redirected to the operator\'s official site where you can register a new account. Follow their promotion instructions — which may include opting in, entering a code, or making a qualifying deposit — to activate the bonus.'
    },
    {
      question: 'Is Reelmont free to use?',
      answer: 'Yes. Reelmont is completely free for users. We earn a commission when you sign up with a partner through our links, at no extra cost to you. This allows us to maintain the site and negotiate exclusive offers while keeping our comparisons independent.'
    },
    {
      question: 'Is my personal information secure?',
      answer: 'We take privacy seriously. Reelmont uses standard encryption and does not store your gambling account credentials. When you register with a partner, your data is handled under that operator\'s privacy policy and UK GDPR requirements. We never sell your personal information to third parties.'
    },
    {
      question: 'What payment methods do partners accept?',
      answer: 'Most featured operators accept Visa and Mastercard debit cards, PayPal, Skrill, Neteller, Paysafecard, and bank transfers. Availability varies by brand — check the operator\'s banking page before signing up. Credit cards are banned for gambling in the UK.'
    },
    {
      question: 'How fast are withdrawals?',
      answer: 'Withdrawal speeds depend on the operator and payment method. E-wallets typically process within 24 hours after verification; bank transfers may take 1–5 business days. Our reviews highlight average payout times for each partner so you can factor this into your decision.'
    },
    {
      question: 'Are there wagering requirements on bonuses?',
      answer: 'Almost all welcome offers include wagering requirements — the number of times you must bet the bonus before withdrawing winnings. Requirements vary widely (e.g. 20x to 50x). Always read the full terms on the operator site before accepting any promotion.'
    },
    {
      question: 'How are Reelmont ratings calculated?',
      answer: 'Our ratings consider licence status, game variety, bonus value, withdrawal speed, mobile experience, customer support, and responsible gambling tools. Scores are updated regularly and displayed on a scale from 9.5 to 10.0 on desktop, with a separate mobile weighting.'
    },
    {
      question: 'Can I use Reelmont on mobile?',
      answer: 'Yes. Reelmont is fully responsive and optimised for smartphones and tablets. Brand cards, reviews, and all navigation work seamlessly on mobile browsers — no app download required.'
    },
    {
      question: 'What if I have a dispute with an operator?',
      answer: 'Contact the operator\'s customer support first. If unresolved, you can escalate to IBAS (Independent Betting Adjudication Service) for licensed UK bookmakers and casinos. We link to IBAS and other dispute resolution bodies in our footer resources.'
    },
    {
      question: 'How do I self-exclude from gambling?',
      answer: 'Register with GAMSTOP at gamstop.co.uk for a free self-exclusion across all UK-licensed operators. You can choose exclusion periods of 6 months, 1 year, or 5 years. Individual operators also offer account-level timeouts and self-exclusion in their settings.'
    },
    {
      question: 'Who can use Reelmont?',
      answer: 'Reelmont is intended for adults aged 18 and over who are physically located in the United Kingdom. Operators verify age and identity during registration. It is illegal for anyone under 18 to gamble in the UK.'
    }
  ];
}
