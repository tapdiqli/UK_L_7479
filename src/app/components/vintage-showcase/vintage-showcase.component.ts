import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vintage-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vintage-showcase.component.html',
  styleUrls: ['./vintage-showcase.component.css']
})
export class VintageShowcaseComponent {
  title = 'Reelmont Classics';
  subtitle = 'The Golden Era of Gaming, Reimagined for Today';
}
