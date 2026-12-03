import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventProfilePage } from './event-profile.page';

describe('EventProfilePage', () => {
  let component: EventProfilePage;
  let fixture: ComponentFixture<EventProfilePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EventProfilePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
