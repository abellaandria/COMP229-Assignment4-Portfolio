
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Home from '../pages/Home';

describe('Home Page Unit Tests', () => {

  const renderHome = () => {
    return render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
  };

  // Test 1: Verify portfolio owner's name
  it('displays the portfolio owner name', () => {
    renderHome();

    expect(
      screen.getByRole('heading', { name: 'Andria Abella' })
    ).toBeInTheDocument();
  });

  // Test 2: Verify professional title
  it('displays the professional title', () => {
    renderHome();

    expect(
      screen.getByText('Software Engineering Technician Student')
    ).toBeInTheDocument();
  });

  // Test 3: Verify profile image
  it('displays the profile image', () => {
    renderHome();

    expect(
      screen.getByRole('img', { name: 'Andria Abella' })
    ).toBeInTheDocument();
  });

  // Test 4: Verify projects navigation link
  it('contains a working projects link', () => {
    renderHome();

    expect(
      screen.getByRole('link', { name: 'View My Projects' })
    ).toHaveAttribute('href', '/projects');
  });

  // Test 5: Verify contact navigation link
  it('contains a working contact link', () => {
    renderHome();

    expect(
      screen.getByRole('link', { name: 'Contact Me' })
    ).toHaveAttribute('href', '/contact');
  });

  // Test 6: Verify mission statement
  it('displays the mission statement', () => {
    renderHome();

    expect(
      screen.getByText('My Mission:')
    ).toBeInTheDocument();
  });

  // Test 7: Verify contact submission success message
  it('displays a thank-you message after contact submission', () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/',
            state: {
              message: 'Your message was sent successfully!'
            }
          }
        ]}
      >
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Thank You!')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Your message was sent successfully!')
    ).toBeInTheDocument();
  });

});
