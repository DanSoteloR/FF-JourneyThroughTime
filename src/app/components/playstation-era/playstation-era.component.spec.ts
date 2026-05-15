import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaystationEraComponent } from './playstation-era.component';

describe('PlaystationEraComponent', () => {
  let component: PlaystationEraComponent;
  let fixture: ComponentFixture<PlaystationEraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlaystationEraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaystationEraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
