import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BugItem, BugStatus } from '../../bug-storage.service';

@Component({
  selector: 'app-bug-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bug-list.component.html',
})
export class BugListComponent {
  @Input() bugs: BugItem[] = [];
  @Output() editBug = new EventEmitter<BugItem>();
  @Output() removeBug = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<{ bug: BugItem; status: BugStatus }>();
}
