import { Injectable } from '@angular/core';

export type BugStatus = 'new' | 'triage' | 'in_progress' | 'blocked' | 'done';
export type BugPriority = 'low' | 'medium' | 'high' | 'critical';

export interface BugItem {
  id: string;
  title: string;
  description: string;
  status: BugStatus;
  priority: BugPriority;
  assignee: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class BugStorageService {
  private readonly storageKey = 'bug-tracker.items.v1';

  load(): BugItem[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw) as BugItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  save(items: BugItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}
