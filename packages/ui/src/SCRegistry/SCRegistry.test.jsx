import { render } from '@testing-library/react';

import { StyledComponentsRegistry } from './SCRegistry';

vi.mock('next/navigation', () => ({
  useServerInsertedHTML: vi.fn(),
}));

describe('ui', () => {
  describe('StyledComponentsRegistry', () => {
    describe('on the client', () => {
      it('should render children correctly', () => {
        const { container } = render(
          <StyledComponentsRegistry>
            <div>Test Child</div>
          </StyledComponentsRegistry>,
        );
        expect(container.textContent).toBe('Test Child');
      });
    });
  });
});
