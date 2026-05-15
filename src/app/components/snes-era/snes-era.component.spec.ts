import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnesEraComponent } from './snes-era.component';

describe('SnesEraComponent', () => {
  let component: SnesEraComponent;
  let fixture: ComponentFixture<SnesEraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SnesEraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SnesEraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
