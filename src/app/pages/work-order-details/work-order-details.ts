import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work-order-details',
  imports: [CommonModule],
  templateUrl: './work-order-details.html',
  styleUrl: './work-order-details.css',
})
export class WorkOrderDetails {
  workOrder = history.state?.workOrder ?? null;
}
