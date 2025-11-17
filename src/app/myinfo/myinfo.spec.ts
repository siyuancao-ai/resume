import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Myinfo } from './myinfo';

describe('Myinfo', () => {
  let component: Myinfo;
  let fixture: ComponentFixture<Myinfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Myinfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Myinfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
