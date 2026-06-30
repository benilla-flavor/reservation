# Inventory System — Exam Cheatsheet

## The 4 Key Concepts Examiners Look For

### 1. MODEL (item.ts)
```typescript
export interface Item {
  id: number;
  name: string;
  category: string;
  quantity: number;
  price: number;
}
```
Just a TypeScript interface — defines the shape of your data.

---

### 2. SERVICE (inventory.service.ts)
Holds all the data + CRUD logic. The component just calls service methods.

```typescript
@Injectable({ providedIn: 'root' })   // makes it a singleton, injected anywhere
export class InventoryService {
  private items: Item[] = [ /* seed data */ ];

  getAll(): Item[]                     { return this.items; }
  add(item: Omit<Item,'id'>): void     { this.items.push({ ...item, id: this.nextId++ }); }
  update(id: number, data): void       { /* find by id, replace */ }
  delete(id: number): void             { this.items = this.items.filter(i => i.id !== id); }
}
```

---

### 3. COMPONENT (item-list.component.ts)
Handles UI logic: search filtering + column sorting.

```typescript
// Search
get filtered(): Item[] {
  const term = this.searchTerm.toLowerCase();
  return this.items.filter(i =>
    i.name.toLowerCase().includes(term) ||
    i.category.toLowerCase().includes(term)
  );
}

// Sort
sortBy(column: string): void {
  if (this.sortColumn === column) this.sortAsc = !this.sortAsc;
  else { this.sortColumn = column; this.sortAsc = true; }
}
```

---

### 4. TEMPLATE (item-list.component.html)
Key Angular syntax to know:

```html
<!-- Two-way binding for search input -->
<input [(ngModel)]="searchTerm" />

<!-- Loop -->
<tr *ngFor="let item of filtered">

<!-- Conditional -->
<app-item-form *ngIf="showForm">

<!-- Click event -->
<button (click)="delete(item.id)">Delete</button>

<!-- Pipe -->
{{ item.price | currency }}
```

---

## Form Component Pattern
The form uses `@Input` and `@Output` to communicate with the parent:

```typescript
@Input() item: Item | null = null;          // receives item for edit mode
@Output() save = new EventEmitter<...>();   // sends data up when submitted
@Output() cancel = new EventEmitter<void>(); // tells parent to close form
```

Parent listens:
```html
<app-item-form
  [item]="editingItem"
  (save)="onSave($event)"
  (cancel)="onCancel()"
></app-item-form>
```

---

## Common Mistakes to Avoid
1. Forgetting `FormsModule` in app.module.ts → `[(ngModel)]` won't work
2. Forgetting `@Injectable({ providedIn: 'root' })` on the service
3. Using `*ngFor` without importing `CommonModule` (it's in BrowserModule, so you're fine)
4. Mutating the original array — always reassign: `this.items = this.items.filter(...)`
5. Forgetting `@Input()` and `@Output()` decorators on child components

---

## Bootstrap Classes Quick Reference
| Purpose | Class |
|---|---|
| Container | `container mt-4` |
| Button primary | `btn btn-primary` |
| Button danger | `btn btn-danger` |
| Button warning | `btn btn-warning` |
| Table | `table table-bordered table-hover` |
| Dark table header | `thead` with `table-dark` |
| Form input | `form-control` |
| Form select | `form-select` |
| Card | `card p-4` |
| Row/Col grid | `row g-3` / `col-md-3` |
| Flex layout | `d-flex justify-content-between` |
| Margin/Padding | `mt-4`, `mb-3`, `me-2`, `p-4` |
| Text muted | `text-muted` |
| Center text | `text-center` |
