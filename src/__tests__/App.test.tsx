import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders dashboard header', () => {
    render(<App />);
    expect(screen.getByText('Assistant Dashboard')).toBeDefined();
  });

  it('renders task sections', () => {
    render(<App />);
    expect(screen.getByText('Current Work')).toBeDefined();
    expect(screen.getByText('Pending Tasks')).toBeDefined();
    expect(screen.getByText('Completed Tasks')).toBeDefined();
  });

  it('renders workspace tasks section', () => {
    render(<App />);
    expect(screen.getByText('Workspace Tasks')).toBeDefined();
  });
});
