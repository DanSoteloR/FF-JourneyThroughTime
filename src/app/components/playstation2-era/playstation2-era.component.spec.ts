import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Playstation2EraComponent } from './playstation2-era.component';

describe('Playstation2EraComponent', () => {
  let component: Playstation2EraComponent;
  let fixture: ComponentFixture<Playstation2EraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Playstation2EraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Playstation2EraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
