import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BEER_DATA, Beer } from './beer-constants';
import { BeerTableComponent } from './beer-table.component';

describe('BeerTableComponent', () => {
  let component: BeerTableComponent;
  let fixture: ComponentFixture<BeerTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeerTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeerTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('when localStorage is blocked', () => {
    let originalStatuses: Beer['status'][];

    beforeEach(() => {
      originalStatuses = BEER_DATA.map(beer => beer.status);
    });

    afterEach(() => {
      vi.restoreAllMocks();
      // BEER_DATA is shared across tests
      BEER_DATA.forEach((beer, index) => {
        beer.status = originalStatuses[index];
      });
    });

    it('should still reset every beer status when clearing', () => {
      vi.spyOn(window, 'confirm').mockReturnValue(true);
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new DOMException('Access is denied', 'SecurityError');
      });
      const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      BEER_DATA.forEach(beer => {
        beer.status = 'liked';
      });

      expect(() => component.clearBeerStatuses()).not.toThrow();
      expect(BEER_DATA.every(beer => beer.status === 'default')).toBe(true);
      expect(error).toHaveBeenCalled();
    });
  });
});
