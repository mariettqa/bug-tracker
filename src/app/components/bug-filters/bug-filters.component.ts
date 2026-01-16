import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BugPriority, BugStatus } from '../../bug-storage.service';

interface BugFilters {
  query: string;
  status: BugStatus | 'all';
  priority: BugPriority | 'all';
  sortBy: 'updated_desc' | 'updated_asc' | 'priority_desc';
}

@Component({
  selector: 'app-bug-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bug-filters.component.html',
})
export class BugFiltersComponent {
  @Input() filters!: BugFilters;
  @Input() count = 0;
  @Output() reset = new EventEmitter<void>();
}
