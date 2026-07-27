import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WorkOrderService } from '../../services/work-order.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-create-work-order',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './create-work-order.html',
  styleUrl: './create-work-order.css',
})
export class CreateWorkOrder {

  workOrder = {
    customerName: '',
    customerMobile: '',
    customerEmail: '',
    proposedDate: ''
  };


  constructor(
    private workOrderService: WorkOrderService,
    private router: Router
  ) {}


  createWorkOrder(form: NgForm) {

    if(form.invalid){
      return;
    }

    console.log(this.workOrder);

    this.workOrderService
      .createWorkOrder(this.workOrder)
      .subscribe({
        next: response => {
          this.router.navigate(
            ['/work-order-details'],
            { state: { workOrder: response } }
          );
        },
        error: error => {
          console.log(error);
        }
      });

  }

  onlyNumbers(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.workOrder.customerMobile = input.value;
  }

}