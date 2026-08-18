import { APP_ROUTES } from './routes.constants';
import { businessImagePath } from './asset-paths.constants';
import { APP_META } from './app.constants';

describe('core constants', () => {
  it('exposes stable home route', () => {
    expect(APP_ROUTES.home).toBe('home');
  });

  it('builds business asset paths without hardcoding folders in callers', () => {
    expect(businessImagePath('cafeteria', 'cover.png')).toBe(
      'assets/images/businesses/cafeteria/cover.png'
    );
  });

  it('defines app metadata used by the shell', () => {
    expect(APP_META.name).toBe('Paló Santo');
    expect(APP_META.maxGameYears).toBe(11);
  });
});
