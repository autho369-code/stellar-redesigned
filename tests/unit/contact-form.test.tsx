import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../../src/components/ContactForm';
import { submitLeadToOps } from '../../src/lib/leads';
import { trackEvent } from '../../src/lib/track';

vi.mock('../../src/lib/leads', () => ({
  submitLeadToOps: vi.fn(async () => true),
}));

vi.mock('../../src/lib/track', () => ({
  trackEvent: vi.fn(),
}));

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

function renderForm() {
  window.history.replaceState({}, '', '/pricing');
  return render(
    <MemoryRouter initialEntries={['/pricing']}>
      <Routes>
        <Route path="/pricing" element={<ContactForm source="pricing-form" embedded />} />
        <Route path="/contact/thanks" element={<p>Thanks page</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('proposal form submission', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    vi.mocked(trackEvent).mockClear();
    vi.mocked(submitLeadToOps).mockClear();
  });

  it('uses type=button for Next and Back so they cannot submit', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(jsonResponse(200, { success: true }));
    renderForm();

    await user.type(screen.getByLabelText(/Full name/i), 'Ada Board');
    await user.type(screen.getByLabelText(/^Email/i), 'ada@example.com');
    const next = screen.getByRole('button', { name: 'Next' });
    expect(next).toHaveAttribute('type', 'button');
    await user.click(next);
    expect(fetchMock).not.toHaveBeenCalled();

    const back = screen.getByRole('button', { name: 'Back' });
    expect(back).toHaveAttribute('type', 'button');
    await user.click(back);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(trackEvent).not.toHaveBeenCalled();
  });

  it('submits from the first step with only name and email', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(jsonResponse(200, { success: true }));
    renderForm();

    await user.type(screen.getByLabelText(/Full name/i), 'Ada Board');
    await user.type(screen.getByLabelText(/^Email/i), 'ada@example.com');
    await user.click(screen.getByRole('button', { name: /Request My Board Consultation/i }));

    expect(await screen.findByText('Thanks page')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body).toMatchObject({
      name: 'Ada Board',
      email: 'ada@example.com',
      lead_source: 'pricing-form',
      landing_page: '/pricing',
    });
    expect(body.submission_id).toEqual(expect.any(String));
    expect(submitLeadToOps).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledTimes(1);
    const eventProps = vi.mocked(trackEvent).mock.calls[0][1] as Record<string, string>;
    expect(eventProps).not.toHaveProperty('name');
    expect(eventProps).not.toHaveProperty('email');
    expect(JSON.stringify(eventProps)).not.toContain('ada@example.com');
    expect(JSON.stringify(eventProps)).not.toContain('Ada Board');
  });

  it('keeps the typed values and skips the conversion when Web3Forms rejects the body', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(jsonResponse(200, { success: false }));
    renderForm();

    await user.type(screen.getByLabelText(/Full name/i), 'Ada Board');
    await user.type(screen.getByLabelText(/^Email/i), 'ada@example.com');
    await user.click(screen.getByRole('button', { name: /Request My Board Consultation/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/could not be submitted/i);
    expect(screen.getByLabelText(/Full name/i)).toHaveValue('Ada Board');
    expect(screen.getByLabelText(/^Email/i)).toHaveValue('ada@example.com');
    expect(screen.queryByText('Thanks page')).not.toBeInTheDocument();
    expect(trackEvent).not.toHaveBeenCalled();
    expect(submitLeadToOps).not.toHaveBeenCalled();

    fetchMock.mockResolvedValue(jsonResponse(200, { success: true }));
    await user.click(screen.getByRole('button', { name: /Request My Board Consultation/i }));
    expect(await screen.findByText('Thanks page')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(trackEvent).toHaveBeenCalledTimes(1);
  });

  it('does not send a second request while the first is in flight', async () => {
    const user = userEvent.setup();
    let resolveFetch: (value: Response) => void = () => {};
    fetchMock.mockImplementation(() => new Promise<Response>((resolve) => { resolveFetch = resolve; }));
    renderForm();

    await user.type(screen.getByLabelText(/Full name/i), 'Ada Board');
    await user.type(screen.getByLabelText(/^Email/i), 'ada@example.com');
    const submit = screen.getByRole('button', { name: /Request My Board Consultation/i });
    await user.click(submit);
    await user.click(submit);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveFetch(jsonResponse(200, { success: true }));
    expect(await screen.findByText('Thanks page')).toBeInTheDocument();
    expect(trackEvent).toHaveBeenCalledTimes(1);
  });

  it('does not convert a honeypot hit', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(jsonResponse(200, { success: true }));
    renderForm();

    await user.type(screen.getByLabelText(/Full name/i), 'Ada Board');
    await user.type(screen.getByLabelText(/^Email/i), 'ada@example.com');
    fireEvent.change(document.getElementById('botcheck') as HTMLInputElement, { target: { value: 'spam-bot' } });

    await user.click(screen.getByRole('button', { name: /Request My Board Consultation/i }));
    expect(await screen.findByText('Thanks page')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(trackEvent).not.toHaveBeenCalled();
    expect(submitLeadToOps).not.toHaveBeenCalled();
  });
});
