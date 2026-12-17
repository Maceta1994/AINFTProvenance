// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AINFTProvenance title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AINFTProvenance/i);
    expect(titleElement).toBeInTheDocument();
});
