import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskResponse, WorkOrderService } from '../../services/work-order.service';

@Component({
  selector: 'app-orders-list',
  
  imports: [CommonModule, RouterLink],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
})
export class OrdersList implements OnInit {
  orders: any;
  isLoading:boolean = true;
  errorMessage = '';

  constructor(private workOrderService: WorkOrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  // loadOrders(): void {
  //   // this.isLoading = true;
  //   this.errorMessage = '';

  //   this.workOrderService.getAllTasks().subscribe((res:any )=> {
      
  //     this.isLoading = false;
  //     this.orders = res;
  //     console.log("jjj",this.isLoading)
  //   });
  // }

  loadOrders(): void {
  this.errorMessage = '';
  this.isLoading = true;

  console.log('Calling API...');

  this.workOrderService.getAllTasks().subscribe({
    next: (res: any) => {
      console.log('API Success', res);

      this.orders = res;
      this.isLoading = false;
      console.log('isLoading:', this.isLoading);
    },
    error: (err) => {
      console.error('API Error', err);

      this.errorMessage = 'Failed to load orders';
      this.isLoading = false;
    }
  });
}
}