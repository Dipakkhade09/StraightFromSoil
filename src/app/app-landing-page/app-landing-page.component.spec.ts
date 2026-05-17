import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppLandingPageComponent } from './app-landing-page.component';

describe('AppLandingPageComponent', () => {
  let component: AppLandingPageComponent;
  let fixture: ComponentFixture<AppLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
