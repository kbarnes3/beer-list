import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent
      ],
      providers: [provideRouter([])],
      declarations: [],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Beer'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Beer');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.app-brand').textContent).toContain('Beer');
  });

  describe('when localStorage is blocked', () => {
    const blocked = () => {
      throw new DOMException('Access is denied', 'SecurityError');
    };

    afterEach(() => {
      vi.restoreAllMocks();
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = '';
    });

    it('should apply the auto theme on startup', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
      const fixture = TestBed.createComponent(AppComponent);

      expect(() => fixture.detectChanges()).not.toThrow();
      expect(fixture.componentInstance.currentTheme).toBe('auto');
      expect(document.documentElement.style.colorScheme).toBe('light');
    });

    it('should still apply a newly selected theme', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      const app = TestBed.createComponent(AppComponent).componentInstance;

      expect(() => app.setTheme('dark')).not.toThrow();
      expect(app.currentTheme).toBe('dark');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(document.documentElement.style.colorScheme).toBe('dark');
      expect(warn).toHaveBeenCalled();
    });
  });
});
