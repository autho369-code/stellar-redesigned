import { StrictMode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ConversionTracking from '../../src/components/ConversionTracking';
import { trackEvent } from '../../src/lib/track';

vi.mock('../../src/lib/track', () => ({
  trackEvent: vi.fn(),
}));

describe('proposal click tracking', () => {
  beforeEach(() => {
    vi.mocked(trackEvent).mockClear();
  });

  it('fires one Proposal CTA Click when StrictMode and a second listener are both mounted', async () => {
    const user = userEvent.setup();
    render(
      <StrictMode>
        <MemoryRouter initialEntries={['/pricing']}>
          <ConversionTracking />
          <ConversionTracking />
          <a href="#proposal-form" data-proposal-cta="pricing-hero" data-proposal-page="/pricing">
            Request Your Exact Quote
          </a>
        </MemoryRouter>
      </StrictMode>,
    );

    await user.click(screen.getByRole('link', { name: 'Request Your Exact Quote' }));

    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith('Proposal CTA Click', {
      placement: 'pricing-hero',
      page: '/pricing',
    });
  });
});
