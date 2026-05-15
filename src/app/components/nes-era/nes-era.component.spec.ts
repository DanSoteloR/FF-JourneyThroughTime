import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NesEraComponent } from './nes-era.component';

describe('NesEraComponent', () => {
  let component: NesEraComponent;
  let fixture: ComponentFixture<NesEraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NesEraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NesEraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
