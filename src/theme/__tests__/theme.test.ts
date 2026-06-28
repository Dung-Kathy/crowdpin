import { theme } from '../theme';

describe('theme', () => {
  describe('colors', () => {
    it('exports all required color tokens', () => {
      const requiredKeys = [
        'background', 'surface', 'surfaceSoft', 'text', 'textSubtle',
        'primary', 'primarySoft', 'accent', 'danger', 'border', 'glass', 'glow',
      ];
      for (const key of requiredKeys) {
        expect(theme.colors).toHaveProperty(key);
      }
    });

    it('has valid hex or rgba color strings', () => {
      const hexOrRgba = /^(#[0-9A-Fa-f]{3,8}|rgba?\(.+\))$/;
      for (const [, value] of Object.entries(theme.colors)) {
        expect(value).toMatch(hexOrRgba);
      }
    });

    it('has dark background color', () => {
      expect(theme.colors.background).toBe('#070D18');
    });

    it('has primary purple and accent green', () => {
      expect(theme.colors.primary).toBe('#7C5CFF');
      expect(theme.colors.accent).toBe('#1ED760');
    });
  });

  describe('spacing', () => {
    it('contains xs through xl in ascending order', () => {
      expect(theme.spacing.xs).toBeLessThan(theme.spacing.sm);
      expect(theme.spacing.sm).toBeLessThan(theme.spacing.md);
      expect(theme.spacing.md).toBeLessThan(theme.spacing.lg);
      expect(theme.spacing.lg).toBeLessThan(theme.spacing.xl);
    });

    it('has all positive numeric values', () => {
      for (const value of Object.values(theme.spacing)) {
        expect(typeof value).toBe('number');
        expect(value).toBeGreaterThan(0);
      }
    });
  });

  describe('radii', () => {
    it('contains sm, md, lg, pill values', () => {
      expect(theme.radii).toHaveProperty('sm');
      expect(theme.radii).toHaveProperty('md');
      expect(theme.radii).toHaveProperty('lg');
      expect(theme.radii).toHaveProperty('pill');
    });

    it('pill radius is large enough for pill shapes', () => {
      expect(theme.radii.pill).toBeGreaterThanOrEqual(999);
    });

    it('radii increase from sm to lg', () => {
      expect(theme.radii.sm).toBeLessThan(theme.radii.md);
      expect(theme.radii.md).toBeLessThan(theme.radii.lg);
    });
  });

  describe('fonts', () => {
    it('exports heading, body, and medium font families', () => {
      expect(theme.fonts.heading).toBe('Inter_700Bold');
      expect(theme.fonts.body).toBe('Inter_400Regular');
      expect(theme.fonts.medium).toBe('Inter_500Medium');
    });
  });
});
