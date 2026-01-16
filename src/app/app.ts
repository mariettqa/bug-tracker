import { Component } from '@angular/core';
import { BugItem, BugPriority, BugStatus, BugStorageService } from './bug-storage.service';
import { BugFiltersComponent } from './components/bug-filters/bug-filters.component';
import { BugFormComponent } from './components/bug-form/bug-form.component';
import { BugHeroComponent } from './components/bug-hero/bug-hero.component';
import { BugListComponent } from './components/bug-list/bug-list.component';

@Component({
  selector: 'app-root',
  imports: [BugHeroComponent, BugFormComponent, BugFiltersComponent, BugListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  appTitle = 'Баг-трекер';
  bugs: BugItem[] = [];

  filters = {
    query: '',
    status: 'all' as BugStatus | 'all',
    priority: 'all' as BugPriority | 'all',
    sortBy: 'updated_desc' as 'updated_desc' | 'updated_asc' | 'priority_desc'
  };

  form = {
    title: '',
    description: '',
    status: 'new' as BugStatus,
    priority: 'medium' as BugPriority,
    assignee: '',
    tags: ''
  };

  editingId: string | null = null;

  constructor(private readonly storage: BugStorageService) {
    this.bugs = this.storage.load();
    if (this.bugs.length === 0) {
      this.seedDemo();
    }
  }

  get filteredBugs(): BugItem[] {
    const query = this.filters.query.trim().toLowerCase();
    let items = this.bugs.filter((bug) => {
      const matchesQuery =
        !query ||
        bug.title.toLowerCase().includes(query) ||
        bug.description.toLowerCase().includes(query) ||
        bug.assignee.toLowerCase().includes(query) ||
        bug.tags.join(' ').toLowerCase().includes(query);
      const matchesStatus = this.filters.status === 'all' || bug.status === this.filters.status;
      const matchesPriority = this.filters.priority === 'all' || bug.priority === this.filters.priority;
      return matchesQuery && matchesStatus && matchesPriority;
    });

    if (this.filters.sortBy === 'updated_desc') {
      items = items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    } else if (this.filters.sortBy === 'updated_asc') {
      items = items.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
    } else {
      const weight = { low: 1, medium: 2, high: 3, critical: 4 } as const;
      items = items.sort((a, b) => weight[b.priority] - weight[a.priority]);
    }

    return items;
  }

  get stats() {
    const total = this.bugs.length;
    const open = this.bugs.filter((bug) => bug.status !== 'done').length;
    const blocked = this.bugs.filter((bug) => bug.status === 'blocked').length;
    const critical = this.bugs.filter((bug) => bug.priority === 'critical').length;
    return { total, open, blocked, critical };
  }

  submitBug() {
    if (!this.form.title.trim()) {
      return;
    }

    if (this.editingId) {
      const existing = this.bugs.find((bug) => bug.id === this.editingId);
      if (!existing) {
        return;
      }
      existing.title = this.form.title.trim();
      existing.description = this.form.description.trim();
      existing.status = this.form.status;
      existing.priority = this.form.priority;
      existing.assignee = this.form.assignee.trim();
      existing.tags = this.normalizeTags(this.form.tags);
      existing.updatedAt = new Date().toISOString();
    } else {
      const now = new Date().toISOString();
      const newBug: BugItem = {
        id: crypto.randomUUID(),
        title: this.form.title.trim(),
        description: this.form.description.trim(),
        status: this.form.status,
        priority: this.form.priority,
        assignee: this.form.assignee.trim(),
        tags: this.normalizeTags(this.form.tags),
        createdAt: now,
        updatedAt: now
      };
      this.bugs = [newBug, ...this.bugs];
    }

    this.persist();
    this.resetForm();
  }

  startEdit(bug: BugItem) {
    this.editingId = bug.id;
    this.form = {
      title: bug.title,
      description: bug.description,
      status: bug.status,
      priority: bug.priority,
      assignee: bug.assignee,
      tags: bug.tags.join(', ')
    };
  }

  cancelEdit() {
    this.resetForm();
  }

  updateStatus(bug: BugItem, status: BugStatus) {
    bug.status = status;
    bug.updatedAt = new Date().toISOString();
    this.persist();
  }

  removeBug(id: string) {
    this.bugs = this.bugs.filter((bug) => bug.id !== id);
    this.persist();
  }

  clearFilters() {
    this.filters = {
      query: '',
      status: 'all',
      priority: 'all',
      sortBy: 'updated_desc'
    };
  }

  private resetForm() {
    this.editingId = null;
    this.form = {
      title: '',
      description: '',
      status: 'new',
      priority: 'medium',
      assignee: '',
      tags: ''
    };
  }

  private normalizeTags(value: string): string[] {
    return value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  private persist() {
    this.storage.save(this.bugs);
  }

  private seedDemo() {
    const now = new Date().toISOString();
    this.bugs = [
      {
        id: crypto.randomUUID(),
        title: 'Ошибка при сохранении формы',
        description: 'При пустом поле "Описание" кнопка сохранения не работает.',
        status: 'triage',
        priority: 'high',
        assignee: 'Иван',
        tags: ['форма', 'ошибка'],
        createdAt: now,
        updatedAt: now
      },
      {
        id: crypto.randomUUID(),
        title: 'Съезжает таблица задач',
        description: 'При открытии страницы таблица на секунду смещается.',
        status: 'in_progress',
        priority: 'medium',
        assignee: 'Оля',
        tags: ['интерфейс', 'верстка'],
        createdAt: now,
        updatedAt: now
      },
      {
        id: crypto.randomUUID(),
        title: 'Не сохраняются теги',
        description: 'После обновления страницы список тегов пустой.',
        status: 'blocked',
        priority: 'critical',
        assignee: 'Анна',
        tags: ['теги', 'данные'],
        createdAt: now,
        updatedAt: now
      }
    ];
    this.persist();
  }
}
