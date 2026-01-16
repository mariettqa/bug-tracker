import { TestBed } from '@angular/core/testing';
import { BugItem, BugStorageService } from './bug-storage.service';

describe('BugStorageService', () => {
  let service: BugStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BugStorageService);
    localStorage.clear();
  });

  it('should save and load items', () => {
    const items: BugItem[] = [
      {
        id: '1',
        title: 'Test',
        description: 'Desc',
        status: 'new',
        priority: 'low',
        assignee: '',
        tags: [],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z'
      }
    ];

    service.save(items);
    expect(service.load()).toEqual(items);
  });

  it('should return empty array for invalid data', () => {
    const key = (service as unknown as { storageKey: string }).storageKey;
    localStorage.setItem(key, '{bad json');
    expect(service.load()).toEqual([]);
  });
});
