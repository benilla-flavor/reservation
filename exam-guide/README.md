# Angular + Bootstrap Inventory System — Exam Guide

## Setup Commands (run these first)
```bash
ng new inventory --routing=true --style=css
cd inventory
npm install bootstrap
```
Add to angular.json under "styles":
```json
"node_modules/bootstrap/dist/css/bootstrap.min.css"
```

## File Structure
```
src/app/
  models/item.ts
  services/inventory.service.ts
  components/
    item-list/
    item-form/
```
