// components/item-form/item-form.component.ts
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item-form',
  templateUrl: './item-form.component.html'
})
export class ItemFormComponent implements OnInit {

  @Input() item: Item | null = null;           // null = Add mode, Item = Edit mode
  @Output() save = new EventEmitter<Omit<Item, 'id'>>();
  @Output() cancel = new EventEmitter<void>();

  name = '';
  category = '';
  quantity = 0;
  price = 0;

  categories = ['Electronics', 'Furniture', 'Stationery', 'Tools', 'Other'];

  get isEdit(): boolean { return this.item !== null; }

  ngOnInit(): void {
    if (this.item) {
      // Pre-fill fields in edit mode
      this.name     = this.item.name;
      this.category = this.item.category;
      this.quantity = this.item.quantity;
      this.price    = this.item.price;
    }
  }

  onSubmit(): void {
    // Basic validation
    if (!this.name.trim() || !this.category || this.quantity < 0 || this.price < 0) {
      alert('Please fill in all fields correctly.');
      return;
    }
    this.save.emit({
      name:     this.name.trim(),
      category: this.category,
      quantity: this.quantity,
      price:    this.price
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
