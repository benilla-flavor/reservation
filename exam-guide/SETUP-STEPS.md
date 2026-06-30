# Get It Running in 5 Minutes

## Step 1 — Create the Angular project
```bash
ng new inventory --routing=false --style=css
cd inventory
npm install bootstrap
```

## Step 2 — Add Bootstrap to angular.json
Open `angular.json`, find `"styles"` under `projects > inventory > architect > build > options`:
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],
```

## Step 3 — Create the files
Copy these files into your project:

```
src/app/models/item.ts                           ← from models/item.ts
src/app/services/inventory.service.ts            ← from services/inventory.service.ts
src/app/components/item-list/item-list.component.ts   ← from components/item-list/
src/app/components/item-list/item-list.component.html ← from components/item-list/
src/app/components/item-form/item-form.component.ts   ← from components/item-form/
src/app/components/item-form/item-form.component.html ← from components/item-form/
```

Or use Angular CLI to generate:
```bash
ng generate component components/item-list
ng generate component components/item-form
ng generate service services/inventory
```
Then paste the code in.

## Step 4 — Update app.module.ts
Replace the contents with the `app.module.ts` file from this guide.
Key thing: `FormsModule` must be in `imports`.

## Step 5 — Update app.component.ts
Replace with the simple one-liner from `app.component.ts`:
```typescript
template: '<app-item-list></app-item-list>'
```

## Step 6 — Run it
```bash
ng serve
```
Open `http://localhost:4200`

---

## What it does out of the box
- ✅ Lists 5 sample inventory items in a Bootstrap table
- ✅ Search bar filters by name or category in real time
- ✅ Click any column header to sort (click again to reverse)
- ✅ Add button opens an inline form
- ✅ Edit button pre-fills the form
- ✅ Delete button removes the item (with confirm dialog)
- ✅ Shows item count

## If they ask you to explain the code

**Model** — `Item` interface defines the data shape (id, name, category, quantity, price)

**Service** — `InventoryService` stores the array and handles all CRUD. Components never touch the array directly.

**item-list component** — the "smart" component. Has the search/sort logic, calls the service, controls whether the form is shown.

**item-form component** — the "dumb" component. Gets data via `@Input`, emits events via `@Output`. Doesn't know about the service.

**Two-way binding** — `[(ngModel)]` on inputs means the variable updates as the user types.

**Event binding** — `(click)="method()"` calls a function when clicked.

**Property binding** — `[item]="editingItem"` passes data into a child component.

**Event emitter** — `(save)="onSave($event)"` receives data from a child component.
