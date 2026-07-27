import { Routes } from '@angular/router';
import { CreateWorkOrder } from './pages/create-work-order/create-work-order';
import { WorkOrderDetails } from './pages/work-order-details/work-order-details';
import { OrdersList } from './pages/orders-list/orders-list';

export const routes: Routes = [
  { path: 'create-work-order', component: CreateWorkOrder },
  { path: 'work-order-details', component: WorkOrderDetails },
  { path: 'orders-list', component: OrdersList },
  { path: 'orders', component: OrdersList }
];
