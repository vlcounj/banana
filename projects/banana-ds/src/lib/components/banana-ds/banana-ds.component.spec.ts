import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BananaDsComponent } from './banana-ds.component';

describe('BananaDsComponent', () => {
  let component: BananaDsComponent;
  let fixture: ComponentFixture<BananaDsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BananaDsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BananaDsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
