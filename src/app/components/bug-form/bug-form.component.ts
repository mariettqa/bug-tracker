import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BugPriority, BugStatus } from '../../bug-storage.service';

interface BugFormModel {
  title: string;
  description: string;
  status: BugStatus;
  priority: BugPriority;
  assignee: string;
  tags: string;
}

@Component({
  selector: 'app-bug-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bug-form.component.html',
})
export class BugFormComponent {
  @Input() form!: BugFormModel;
  @Input() editing = false;
  @Output() submitBug = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onSubmit() {
    this.submitBug.emit();
  }
}
