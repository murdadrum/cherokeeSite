import { render, screen } from '@testing-library/react';
import { Badge } from '@/components/ui/Badge';

describe('Badge', () => {
  it('renders children text', () => {
    render(<Badge>Government</Badge>);
    expect(screen.getByText('Government')).toBeInTheDocument();
  });

  it('applies Government variant classes', () => {
    const { container } = render(<Badge variant="Government">Gov</Badge>);
    expect(container.firstChild).toHaveClass('bg-cn-forest-light', 'text-cn-forest');
  });

  it('applies Culture variant classes', () => {
    const { container } = render(<Badge variant="Culture">Culture</Badge>);
    expect(container.firstChild).toHaveClass('bg-cn-earth-light', 'text-cn-earth');
  });

  it('applies Health variant classes', () => {
    const { container } = render(<Badge variant="Health">Health</Badge>);
    expect(container.firstChild).toHaveClass('bg-cn-sky-light', 'text-cn-sky');
  });

  it('falls back to default classes when no variant is given', () => {
    const { container } = render(<Badge>Unknown</Badge>);
    expect(container.firstChild).toHaveClass('bg-gray-100', 'text-gray-700');
  });
});
