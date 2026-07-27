import { Component, OnInit } from '@angular/core';
import { WorkOrderService } from '../../services/work-order.service';

@Component({
  selector: 'app-orders-list',
  imports: [],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
})
export class OrdersList implements OnInit {

  orders: any[] = [];
   constructor(
    private workOrderService: WorkOrderService
  ) {}

  ngOnInit(): void{

    this.workOrderService.getAllOrders().subscribe(

      {
        next:(data)=> { this.orders=data; console.log(data);},
        error:(error)=> { console.error('Error fetching orders:', error);}
      }

    );

  }


}
