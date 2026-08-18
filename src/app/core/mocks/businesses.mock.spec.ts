import { MOCK_BUSINESSES, findMockBusiness } from './businesses.mock';

describe('MOCK_BUSINESSES', () => {
  it('includes the six starter businesses', () => {
    expect(MOCK_BUSINESSES.length).toBe(6);
    expect(MOCK_BUSINESSES.map((item) => item.id)).toEqual([
      'carpentry',
      'cafe',
      'clothing',
      'mechanic',
      'nursery',
      'pizzeria',
    ]);
  });

  it('finds a business by id', () => {
    expect(findMockBusiness('cafe')?.name).toBe('Cafetería');
  });
});
