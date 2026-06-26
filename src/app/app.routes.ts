import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { OverviewPageComponent } from './pages/overview-page/overview-page.component';
import { FeaturesPageComponent } from './pages/features-page/features-page.component';
import { HowItWorksPageComponent } from './pages/how-it-works-page/how-it-works-page.component';
import { ReviewsPageComponent } from './pages/reviews-page/reviews-page.component';
import { FaqPageComponent } from './pages/faq-page/faq-page.component';
import { ResponsibleGamblingPageComponent } from './pages/responsible-gambling-page/responsible-gambling-page.component';
import { TermsAndConditionsPageComponent } from './pages/terms-and-conditions-page/terms-and-conditions-page.component';
import { PrivacyPolicyPageComponent } from './pages/privacy-policy-page/privacy-policy-page.component';
import { CookiePolicyPageComponent } from './pages/cookie-policy-page/cookie-policy-page.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: '', component: OverviewPageComponent },
      { path: 'overview', redirectTo: '', pathMatch: 'full' },
      { path: 'features', component: FeaturesPageComponent },
      { path: 'how-it-works', component: HowItWorksPageComponent },
      { path: 'reviews', component: ReviewsPageComponent },
      { path: 'faq', component: FaqPageComponent },
      { path: 'responsible-gambling', component: ResponsibleGamblingPageComponent },
      { path: 'terms-and-conditions', component: TermsAndConditionsPageComponent },
      { path: 'privacy-policy', component: PrivacyPolicyPageComponent },
      { path: 'cookie-policy', component: CookiePolicyPageComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
