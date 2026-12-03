
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import Navbar from '../components/Navbar';

describe('Navbar Unit Tests', () => {

  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  const renderNavbar = () => {
    return render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
  };

  // Test 1: Verify portfolio logo
  it('displays the portfolio logo', () => {
    renderNavbar();

    expect(
      screen.getByRole('link', { name: 'AA' })
    ).toBeInTheDocument();
  });

  // Test 2: Verify navigation links
  it('displays all main navigation links', () => {
    renderNavbar();

    const links = [
      'Home',
      'About Me',
      'Projects',
      'Education',
      'Services',
      'Contact Me'
    ];

    links.forEach((link) => {
      expect(
        screen.getByRole('link', { name: link })
      ).toBeInTheDocument();
    });
  });

  // Test 3: Verify guest authentication links
  it('displays Sign In and Sign Up for guests', () => {
    renderNavbar();

    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  // Test 4: Verify authenticated user navigation
  it('displays Sign Out for authenticated users', () => {
    sessionStorage.setItem('token', 'test-token');

    sessionStorage.setItem(
      'user',
      JSON.stringify({
        name: 'Test User',
        role: 'user'
      })
    );

    renderNavbar();

    expect(
      screen.getByRole('button', { name: 'Sign Out' })
    ).toBeInTheDocument();

    expect(screen.queryByText('Sign In')).not.toBeInTheDocument();
  });

  // Test 5: Verify admin-only navigation
  it('displays Manage Users for admin users', () => {
    sessionStorage.setItem('token', 'test-token');

    sessionStorage.setItem(
      'user',
      JSON.stringify({
        name: 'Admin User',
        role: 'admin'
      })
    );

    renderNavbar();

    expect(
      screen.getByRole('link', { name: 'Manage Users' })
    ).toHaveAttribute('href', '/admin/users');
  });

  // Test 6: Verify regular user restrictions
  it('hides Manage Users for regular users', () => {
    sessionStorage.setItem('token', 'test-token');

    sessionStorage.setItem(
      'user',
      JSON.stringify({
        name: 'Regular User',
        role: 'user'
      })
    );

    renderNavbar();

    expect(
      screen.queryByText('Manage Users')
    ).not.toBeInTheDocument();
  });

  // Test 7: Verify sign-out functionality
  it('clears session storage when signing out', () => {
    sessionStorage.setItem('token', 'test-token');

    sessionStorage.setItem(
      'user',
      JSON.stringify({
        name: 'Test User',
        role: 'user'
      })
    );

    vi.spyOn(window, 'alert').mockImplementation(() => {});

    renderNavbar();

    fireEvent.click(
      screen.getByRole('button', { name: 'Sign Out' })
    );

    expect(sessionStorage.getItem('token')).toBeNull();
    expect(sessionStorage.getItem('user')).toBeNull();

    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

});
