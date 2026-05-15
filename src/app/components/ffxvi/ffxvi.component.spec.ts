import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FfxviComponent } from './ffxvi.component';

describe('FfxviComponent', () => {
  let component: FfxviComponent;
  let fixture: ComponentFixture<FfxviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FfxviComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FfxviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
