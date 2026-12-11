import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsFairsComponent } from './products-fairs.component';

describe('ProductsFairsComponent', () => {
  let component: ProductsFairsComponent;
  let fixture: ComponentFixture<ProductsFairsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductsFairsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsFairsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
