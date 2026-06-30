// components/item-list/item-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Item } from '../../models/item';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html'
})
export class ItemListComponent implements OnInit {

  items: Item[] = [];
  searchTerm = '';
  sortColumn = 'name';
  sortAsc = true;

  showForm = false;
  editingItem: Item | null = null;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.items = this.inventoryService.getAll();
  }

  // ── Search ──────────────────────────────────────────────────
  get filtered(): Item[] {
    const term = this.searchTerm.toLowerCase();
    const filtered = term
      ? this.items.filter(i =>
          i.name.toLowerCase().includes(term) ||
          i.category.toLowerCase().includes(term)
        )
      : [...this.items];

    // ── Sort ──
    return filtered.sort((a, b) => {
      const valA = (a as any)[this.sortColumn];
      const valB = (b as any)[this.sortColumn];
      if (valA < valB) return this.sortAsc ? -1 : 1;
      if (valA > valB) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }

  sortBy(column: string): void {
    if (this.sortColumn === column) {
      this.sortAsc = !this.sortAsc;      // toggle direction
    } else {
      this.sortColumn = column;
      this.sortAsc = true;
    }
  }

  sortIcon(column: string): string {
    if (this.sortColumn !== column) return '↕';
    return this.sortAsc ? '↑' : '↓';
  }

  // ── CRUD ────────────────────────────────────────────────────
  openAdd(): void {
    this.editingItem = null;
    this.showForm = true;
  }

  openEdit(item: Item): void {
    this.editingItem = { ...item };
    this.showForm = true;
  }

  delete(id: number): void {
    if (confirm('Delete this item?')) {
      this.inventoryService.delete(id);
      this.load();
    }
  }

  onSave(item: Omit<Item, 'id'>): void {
    if (this.editingItem) {
      this.inventoryService.update(this.editingItem.id, item);
    } else {
      this.inventoryService.add(item);
    }
    this.showForm = false;
    this.editingItem = null;
    this.load();
  }

  onCancel(): void {
    this.showForm = false;
    this.editingItem = null;
  }
}
