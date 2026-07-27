import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkOrder } from './create-work-order';

describe('CreateWorkOrder', () => {
  let component: CreateWorkOrder;
  let fixture: ComponentFixture<CreateWorkOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateWorkOrder],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateWorkOrder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
