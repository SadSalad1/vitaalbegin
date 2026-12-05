import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AuthService as Auth0Service } from '@auth0/auth0-angular';
import { of } from 'rxjs';
import { AppComponent } from './app';

// De echte Auth0-service heeft een Auth0-configuratie nodig. In een test vervangen we hem
// door een eenvoudige stub van een niet-ingelogde bezoeker.
const auth0Stub = {
  isLoading$: of(false),
  isAuthenticated$: of(false),
  user$: of(null),
  loginWithRedirect: () => of(undefined),
  logout: () => undefined,
};

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: Auth0Service, useValue: auth0Stub },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the navbar and footer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});
