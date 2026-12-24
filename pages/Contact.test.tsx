import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ContactProvider, useContact } from '../components/layout/ContactContext'
import Contact from './Contact'

function Probe() {
  const { isOpen, context } = useContact()
  return <div data-testid="probe">{isOpen ? 'open' : 'closed'}|{context ?? ''}</div>
}

describe('Contact', () => {
  it('shows the primary contact and opens the assessment inquiry', () => {
    render(
      <ContactProvider>
        <MemoryRouter>
          <Contact />
          <Probe />
        </MemoryRouter>
      </ContactProvider>,
    )
    expect(screen.getByText('Pranav Pandey')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '+91 70174 51797' })).toHaveAttribute('href', 'tel:+917017451797')
    fireEvent.click(screen.getByRole('button', { name: /book a claude architecture assessment/i }))
    expect(screen.getByTestId('probe')).toHaveTextContent('open|Claude architecture assessment')
  })
})
