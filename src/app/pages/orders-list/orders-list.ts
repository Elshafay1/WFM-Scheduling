import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { WorkOrderService } from '../../services/work-order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders-list',
  imports: [  CommonModule
],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
})
export class OrdersList implements OnInit {

  orders: any[] = [];
   constructor(
    private workOrderService: WorkOrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void{

    this.workOrderService.getAllOrders().subscribe(

      {
        next:(data)=> { this.orders=data;
          
           console.log(data);
          this.cdr.detectChanges();},
        error:(error)=> { console.error('Error fetching orders:', error);}
      }

    );

  }


}
