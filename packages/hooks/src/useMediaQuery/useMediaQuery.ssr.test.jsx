// @vitest-environment node
import { renderToString } from 'react-dom/server';

import { useMediaQuery } from './useMediaQuery';

describe('useMediaQuery (SSR)', () => {
  it('should default to false when no fallback is provided', () => {
    const TestComponent = () => String(useMediaQuery('(min-width: 600px)'));
    expect(renderToString(<TestComponent />)).toBe('false');
  });

  it('should use the constant boolean provided as fallback', () => {
    const TestComponent = () => String(useMediaQuery('(max-width: 768px)', { fallback: true }));
    expect(renderToString(<TestComponent />)).toBe('true');
  });

  it.each([true, false])('should execute the fallback function and use its return value (%s)', (fallbackValue) => {
    const TestComponent = () => String(useMediaQuery('(max-width: 768px)', { fallback: () => fallbackValue }));
    expect(renderToString(<TestComponent />)).toBe(String(fallbackValue));
  });
});
