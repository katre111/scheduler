import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SehedularComponent } from './sehedular.component';

describe('SehedularComponent', () => {
  let component: SehedularComponent;
  let fixture: ComponentFixture<SehedularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SehedularComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SehedularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
