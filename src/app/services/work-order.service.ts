import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface TaskResponse {
  id: number;
  orderNo: string;
  status: string;
  creationDate: string;
  proposedDate: string;
  customerName: string;
  customerMobile: string;
  customerEmail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class WorkOrderService {

  private apiUrl = 'http://localhost/api/tasks';

  constructor(private http: HttpClient) {}

  createWorkOrder(workOrder: any) {
    return this.http.post(
      this.apiUrl,
      workOrder
    );
  }

  getAllTasks(): Observable<TaskResponse[]> {
    return this.http.get<unknown>(this.apiUrl).pipe(
      map(response => this.normalizeTasksResponse(response))
    );
  }

  getAllWorkOrders(): Observable<TaskResponse[]> {
    return this.getAllTasks();
  }

  private normalizeTasksResponse(response: unknown): TaskResponse[] {
    if (Array.isArray(response)) {
      return response as TaskResponse[];
    }

    if (response && typeof response === 'object') {
      const normalizedResponse = response as {
        data?: TaskResponse[];
        tasks?: TaskResponse[];
        items?: TaskResponse[];
      };

      return normalizedResponse.data ?? normalizedResponse.tasks ?? normalizedResponse.items ?? [];
    }

    return [];
  }

}