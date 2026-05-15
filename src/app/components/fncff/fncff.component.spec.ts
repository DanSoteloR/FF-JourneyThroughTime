import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FncffComponent } from './fncff.component';

describe('FncffComponent', () => {
  let component: FncffComponent;
  let fixture: ComponentFixture<FncffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FncffComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FncffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
