import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ContactProvider, useContact } from './layout/ContactContext';
import { Footer } from './Footer';

function Probe() {
  const { isOpen, context } = useContact();
  return <div data-testid="probe">{isOpen ? 'open' : 'closed'}|{context ?? ''}</div>;
}

function renderFooter() {
  return render(
    <ContactProvider>
      <MemoryRouter>
        <Footer onStartConversation={() => {}} />
        <Probe />
      </MemoryRouter>
    </ContactProvider>,
  );
}

describe('Footer', () => {
  it('renders page + legal nav links', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'Engagement' })).toHaveAttribute('href', '/engagement');
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
  });
  it('shows the legal entity block required for partner vetting', () => {
    renderFooter();
    const legal = screen.getByTestId('legal-footer');
    expect(legal).toHaveTextContent('AXOLOTL EMPRISE LLP');
    expect(legal).toHaveTextContent('LLPIN: ACD-9809');
    expect(legal).toHaveTextContent('GSTIN: 05ACDFA8810F1ZR');
    expect(legal).toHaveTextContent('Dehradun, Uttarakhand – 248001');
    expect(screen.getByRole('link', { name: '+91 70174 51797' })).toHaveAttribute('href', 'tel:+917017451797');
  });
  it('"Book a discovery call" opens the contact modal tagged Discovery call', () => {
    renderFooter();
    fireEvent.click(screen.getByRole('button', { name: /book a discovery call/i }));
    expect(screen.getByTestId('probe')).toHaveTextContent('open|Discovery call');
  });
});
