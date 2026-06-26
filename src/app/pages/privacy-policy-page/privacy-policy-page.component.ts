import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy-policy-page',
  standalone: true,
  templateUrl: './privacy-policy-page.component.html',
  styleUrl: './privacy-policy-page.component.css'
})
export class PrivacyPolicyPageComponent {
  lastUpdated = '26 June 2026';

  sections = [
    {
      title: '1. Who We Are',
      paragraphs: [
        'Reelmont ("we", "us") operates www.reelmont.com, a UK comparison website for licensed online gaming operators. We are the data controller for personal information collected through this Website.',
        'For privacy enquiries, contact: privacy@reelmont.com.'
      ]
    },
    {
      title: '2. Information We Collect',
      paragraphs: [
        'We may collect: (a) technical data such as IP address, browser type, device information, and pages visited; (b) usage data including click patterns and referral sources; (c) cookie data as described in our Cookie Policy; (d) any information you voluntarily submit via contact forms or email.',
        'We do not collect gambling account credentials or financial details — those are handled directly by operator sites you visit through our links.'
      ]
    },
    {
      title: '3. How We Use Your Information',
      paragraphs: [
        'We use collected data to: operate and improve the Website; analyse traffic and user behaviour; attribute referrals to partner operators; comply with legal obligations; and prevent fraud or abuse.',
        'We do not sell your personal data to third parties for their marketing purposes.'
      ]
    },
    {
      title: '4. Legal Basis for Processing (UK GDPR)',
      paragraphs: [
        'We process personal data on the following bases: legitimate interests (site analytics, affiliate attribution, security); consent (where required for non-essential cookies); and legal obligation (where applicable).',
        'You may withdraw consent for cookie-based processing at any time via your browser settings or our cookie controls.'
      ]
    },
    {
      title: '5. Sharing Your Information',
      paragraphs: [
        'We may share data with: analytics providers (e.g. Google Analytics); affiliate tracking partners when you click outbound links; hosting and infrastructure providers; and authorities when required by law.',
        'All third-party processors are bound by data processing agreements and UK GDPR-compliant safeguards.'
      ]
    },
    {
      title: '6. International Transfers',
      paragraphs: [
        'Some service providers may process data outside the UK. Where this occurs, we ensure appropriate safeguards such as UK adequacy decisions or Standard Contractual Clauses are in place.'
      ]
    },
    {
      title: '7. Data Retention',
      paragraphs: [
        'We retain personal data only as long as necessary for the purposes outlined in this policy, typically up to 26 months for analytics data unless a longer period is required by law.'
      ]
    },
    {
      title: '8. Your Rights',
      paragraphs: [
        'Under UK data protection law, you have the right to: access your data; rectify inaccurate data; erase data in certain circumstances; restrict or object to processing; data portability; and lodge a complaint with the Information Commissioner\'s Office (ICO) at ico.org.uk.',
        'To exercise your rights, email privacy@reelmont.com. We will respond within one month.'
      ]
    },
    {
      title: '9. Security',
      paragraphs: [
        'We implement appropriate technical and organisational measures to protect your data, including HTTPS encryption, access controls, and regular security reviews. No method of transmission over the internet is 100% secure.'
      ]
    },
    {
      title: '10. Changes to This Policy',
      paragraphs: [
        'We may update this Privacy Policy periodically. The "Last updated" date at the top reflects the most recent revision. We encourage you to review this page regularly.'
      ]
    }
  ];
}
