import { render, screen } from '@testing-library/react';
import App from './App';

test('renders UdhaarPay brand', () => {
  render(<App />);
  const brandText = screen.getAllByText(/UdhaarPay/i)[0];
  expect(brandText).toBeInTheDocument();
});
