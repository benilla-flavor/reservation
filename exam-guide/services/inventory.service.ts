// services/inventory.service.ts
import { Injectable } from '@angular/core';
import { Item } from '../models/item';

@Injectable({ providedIn: 'root' })
export class InventoryService {

  private items: Item[] = [
    { id: 1, name: 'Laptop',     category: 'Electronics', quantity: 10, price: 999.99 },
    { id: 2, name: 'Desk Chair', category: 'Furniture',   quantity: 25, price: 199.99 },
    { id: 3, name: 'Notebook',   category: 'Stationery',  quantity: 100, price: 2.99 },
    { id: 4, name: 'Monitor',    category: 'Electronics', quantity: 15, price: 299.99 },
    { id: 5, name: 'Pen Set',    category: 'Stationery',  quantity: 50, price: 9.99 },
  ];

  private nextId = 6;

  getAll(): Item[] {
    return this.items;
  }

  getById(id: number): Item | undefined {
    return this.items.find(i => i.id === id);
  }

  add(item: Omit<Item, 'id'>): void {
    this.items.push({ ...item, id: this.nextId++ });
  }

  update(id: number, updated: Omit<Item, 'id'>): void {
    const index = this.items.findIndex(i => i.id === id);
    if (index > -1) {
      this.items[index] = { ...updated, id };
    }
  }

  delete(id: number): void {
    this.items = this.items.filter(i => i.id !== id);
  }
}
