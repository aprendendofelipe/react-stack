// @vitest-environment node
import { renderToString } from 'react-dom/server';

import { StyledComponentsRegistry } from './SCRegistry';

const hoisted = vi.hoisted(() => ({
  useServerInsertedHTML: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useServerInsertedHTML: hoisted.useServerInsertedHTML,
}));

describe('ui', () => {
  describe('StyledComponentsRegistry', () => {
    describe('on the server', () => {
      it('should render children correctly', () => {
        const html = renderToString(
          <StyledComponentsRegistry>
            <div>Test Child</div>
          </StyledComponentsRegistry>,
        );

        expect(html).toContain('Test Child');
      });

      it('should call useServerInsertedHTML', () => {
        renderToString(
          <StyledComponentsRegistry>
            <div>Test Child</div>
          </StyledComponentsRegistry>,
        );

        expect(hoisted.useServerInsertedHTML).toHaveBeenCalled();
      });
    });
  });
});
