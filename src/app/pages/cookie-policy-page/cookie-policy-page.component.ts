import { Component } from '@angular/core';

@Component({
  selector: 'app-cookie-policy-page',
  standalone: true,
  templateUrl: './cookie-policy-page.component.html',
  styleUrl: './cookie-policy-page.component.css'
})
export class CookiePolicyPageComponent {
  lastUpdated = '26 June 2026';

  sections = [
    {
      title: '1. What Are Cookies?',
      paragraphs: [
        'Cookies are small text files stored on your device when you visit a website. They help sites remember preferences, analyse traffic, and deliver relevant content. Similar technologies include pixels, local storage, and session storage.'
      ]
    },
    {
      title: '2. How Reelmont Uses Cookies',
      paragraphs: [
        'We use cookies to: keep the site functioning correctly; remember your preferences; measure visitor traffic and behaviour; attribute referrals to partner operators; and improve our content and user experience.',
        'Some cookies are set by third-party services we use, such as analytics and affiliate tracking platforms.'
      ]
    },
    {
      title: '3. Types of Cookies We Use',
      paragraphs: [],
      list: [
        'Strictly Necessary — Required for core site functionality. Cannot be disabled.',
        'Analytics — Help us understand how visitors use the site (e.g. page views, session duration).',
        'Affiliate / Marketing — Track clicks to partner sites so we can attribute referrals and maintain our service.',
        'Preference — Remember settings such as cookie consent choices.'
      ]
    },
    {
      title: '4. Third-Party Cookies',
      paragraphs: [
        'When you click a link to a partner operator, that site will set its own cookies governed by their cookie policy. We do not control third-party cookies and recommend reviewing each operator\'s policy before registering.',
        'Analytics providers such as Google may set cookies if enabled on our site. You can opt out via browser settings or provider tools.'
      ]
    },
    {
      title: '5. Managing Cookies',
      paragraphs: [
        'You can control cookies through your browser settings. Most browsers allow you to block or delete cookies. Note that disabling certain cookies may affect site functionality.',
        'To manage cookies in popular browsers: Chrome — Settings → Privacy and security → Cookies; Firefox — Settings → Privacy & Security; Safari — Preferences → Privacy; Edge — Settings → Cookies and site permissions.'
      ]
    },
    {
      title: '6. Cookie Retention',
      paragraphs: [
        'Session cookies expire when you close your browser. Persistent cookies remain for a set period — typically between 30 days and 2 years depending on their purpose. Affiliate tracking cookies usually persist for 30–90 days.'
      ]
    },
    {
      title: '7. Your Consent',
      paragraphs: [
        'Where required by law, we request your consent before placing non-essential cookies. You may withdraw consent at any time by clearing cookies or adjusting your browser settings.',
        'Strictly necessary cookies do not require consent as they are essential for the Website to operate.'
      ]
    },
    {
      title: '8. Updates',
      paragraphs: [
        'We may update this Cookie Policy to reflect changes in technology or regulation. Check the "Last updated" date above for the latest version.',
        'For questions, contact privacy@reelmont.com.'
      ]
    }
  ];
}
