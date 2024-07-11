import SchemaCard from '@/app/(core)/dashboard/(root)/SchemaCard';
import { render, screen } from '@testing-library/react';

describe('SchemaCard', () => {
  it('should render card', () => {
    render(<SchemaCard />);
    const cards = screen.getAllByText(/schema/i);
    cards.forEach((card) => {
      expect(card).toBeInTheDocument();
    });
  });
});
