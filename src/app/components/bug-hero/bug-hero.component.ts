import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-bug-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bug-hero.component.html',
})
export class BugHeroComponent {
  @Input() title = 'Баг-трекер';
  @Input() stats = {
    total: 0,
    open: 0,
    blocked: 0,
    critical: 0
  };
}
