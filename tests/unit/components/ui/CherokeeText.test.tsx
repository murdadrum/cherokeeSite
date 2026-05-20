import { render, screen } from '@testing-library/react';
import { CherokeeText } from '@/components/CherokeeText';

describe('CherokeeText', () => {
  it('renders with lang="chr" attribute', () => {
    const { container } = render(<CherokeeText>ᎠᏂᎩᏚᏩᎩ</CherokeeText>);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveAttribute('lang', 'chr');
  });

  it('applies font-cherokee class', () => {
    const { container } = render(<CherokeeText>ᎣᏏᏲ</CherokeeText>);
    const el = container.firstChild as HTMLElement;
    expect(el.className).toContain('font-cherokee');
  });

  it('renders sr-only label when srLabel is provided', () => {
    render(<CherokeeText srLabel="Cherokee Nation">ᎠᏂᎩᏚᏩᎩ</CherokeeText>);
    expect(screen.getByText('Cherokee Nation')).toHaveClass('sr-only');
  });

  it('hides syllabary from screen readers when srLabel is set', () => {
    const { container } = render(
      <CherokeeText srLabel="Cherokee Nation">ᎠᏂᎩᏚᏩᎩ</CherokeeText>
    );
    const syllabarySpan = container.querySelector('[aria-hidden="true"]');
    expect(syllabarySpan).toBeInTheDocument();
    expect(syllabarySpan?.textContent).toBe('ᎠᏂᎩᏚᏩᎩ');
  });

  it('does not render sr-only span when srLabel is absent', () => {
    const { container } = render(<CherokeeText>ᎣᏏᏲ</CherokeeText>);
    expect(container.querySelector('.sr-only')).not.toBeInTheDocument();
  });

  it('renders as the specified tag', () => {
    const { container } = render(<CherokeeText as="h2">ᎣᏏᏲ</CherokeeText>);
    expect(container.querySelector('h2')).toBeInTheDocument();
  });
});
