import { Component } from '@angular/core';

@Component({
  selector: 'app-terms-and-conditions-page',
  standalone: true,
  templateUrl: './terms-and-conditions-page.component.html',
  styleUrl: './terms-and-conditions-page.component.css'
})
export class TermsAndConditionsPageComponent {
  lastUpdated = '26 June 2026';

  sections = [
    {
      title: '1. Introduction',
      paragraphs: [
        'Welcome to Reelmont ("we", "us", "our"). By accessing or using www.reelmont.com (the "Website"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Website.',
        'Reelmont is an information and comparison service. We do not operate gambling services, accept wagers, or hold customer funds. We provide links to third-party operators licensed in the United Kingdom.'
      ]
    },
    {
      title: '2. Eligibility',
      paragraphs: [
        'The Website is intended for users aged 18 and over who are located in the United Kingdom. By using the Website, you confirm that you meet these requirements.',
        'It is your responsibility to ensure that online gambling is legal in your jurisdiction before registering with any operator we feature.'
      ]
    },
    {
      title: '3. Affiliate Disclosure',
      paragraphs: [
        'Reelmont may receive commission from operators when you click a link and register or deposit with a partner site. This does not affect the price you pay or the offers you receive.',
        'Our ratings and reviews are produced independently. Commercial relationships do not guarantee placement or score, though they may influence which brands we feature.'
      ]
    },
    {
      title: '4. Accuracy of Information',
      paragraphs: [
        'We strive to keep offer details, ratings, and operator information accurate and up to date. However, promotions change frequently and we cannot guarantee that all information is current at the time you visit.',
        'Always verify bonus terms, wagering requirements, and eligibility directly on the operator\'s website before signing up or depositing.'
      ]
    },
    {
      title: '5. Third-Party Websites',
      paragraphs: [
        'When you leave Reelmont via an outbound link, you are subject to that operator\'s terms, privacy policy, and rules. We are not responsible for the content, conduct, or policies of third-party sites.',
        'Any dispute regarding accounts, bonuses, or payouts must be resolved directly with the relevant operator or through applicable dispute resolution services such as IBAS.'
      ]
    },
    {
      title: '6. Intellectual Property',
      paragraphs: [
        'All content on the Website — including text, graphics, logos, and design — is owned by or licensed to Reelmont and protected by copyright and trademark laws. You may not reproduce, distribute, or modify our content without written permission.'
      ]
    },
    {
      title: '7. Limitation of Liability',
      paragraphs: [
        'The Website is provided "as is" without warranties of any kind. To the fullest extent permitted by law, Reelmont shall not be liable for any direct, indirect, or consequential losses arising from your use of the Website or reliance on its content.',
        'We are not liable for gambling losses incurred on third-party operator sites accessed through our links.'
      ]
    },
    {
      title: '8. Responsible Gambling',
      paragraphs: [
        'Gambling carries risk and should be treated as entertainment only. We promote responsible gambling and link to support organisations including BeGambleAware, GamCare, and GAMSTOP. See our Responsible Gambling page for further guidance.'
      ]
    },
    {
      title: '9. Changes to These Terms',
      paragraphs: [
        'We may update these Terms and Conditions at any time. Changes take effect when published on this page. Continued use of the Website after changes constitutes acceptance of the revised terms.'
      ]
    },
    {
      title: '10. Contact',
      paragraphs: [
        'For questions about these Terms and Conditions, please contact us at legal@reelmont.com.'
      ]
    }
  ];
}
