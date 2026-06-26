import { Component } from '@angular/core';

@Component({
  selector: 'app-responsible-gambling-page',
  standalone: true,
  templateUrl: './responsible-gambling-page.component.html',
  styleUrl: './responsible-gambling-page.component.css'
})
export class ResponsibleGamblingPageComponent {
  intro = 'Gambling should always remain entertainment — never a way to make money or solve financial problems. Reelmont is committed to promoting safer gambling and connecting you with trusted UK support services.';

  tips = [
    'Set a budget before you start and never exceed it',
    'Decide how long you will play and stick to that time limit',
    'Never chase losses — accept them as the cost of entertainment',
    'Do not gamble when stressed, upset, or under the influence',
    'Balance gambling with other hobbies and social activities',
    'Never borrow money to gamble or use funds meant for essentials'
  ];

  warningSigns = [
    'Spending more money or time gambling than you planned',
    'Feeling restless or irritable when trying to cut down',
    'Gambling to escape problems or relieve negative feelings',
    'Lying to family or friends about how much you gamble',
    'Needing to gamble with larger amounts to feel excitement',
    'Jeopardising relationships, jobs, or opportunities because of gambling'
  ];

  tools = [
    {
      title: 'Deposit Limits',
      description: 'Set daily, weekly, or monthly caps on how much you can deposit. All UK-licensed operators must offer this tool in your account settings.'
    },
    {
      title: 'Reality Checks',
      description: 'Receive pop-up reminders showing how long you have been playing and your net position. Helps you stay aware during sessions.'
    },
    {
      title: 'Time-Outs',
      description: 'Take a short break from 24 hours up to 6 weeks without permanently closing your account. Available directly through each operator.'
    },
    {
      title: 'Self-Exclusion',
      description: 'Block yourself from one operator or all UK-licensed sites via GAMSTOP. Exclusion periods range from 6 months to 5 years and cannot be reversed early.'
    }
  ];

  helpOrganisations = [
    {
      name: 'BeGambleAware',
      url: 'https://www.begambleaware.org',
      phone: '0808 8020 133',
      description: 'Free, confidential advice and support for anyone affected by gambling harm.'
    },
    {
      name: 'GamCare',
      url: 'https://www.gamcare.org.uk',
      phone: '0808 8020 133',
      description: 'Support, counselling, and the National Gambling Helpline available 24/7.'
    },
    {
      name: 'GAMSTOP',
      url: 'https://www.gamstop.co.uk',
      phone: null,
      description: 'Free self-exclusion scheme covering all UK-licensed online gambling operators.'
    },
    {
      name: 'Gambling Therapy',
      url: 'https://www.gamblingtherapy.org',
      phone: null,
      description: 'Global support service offering live chat and forums in multiple languages.'
    }
  ];
}
