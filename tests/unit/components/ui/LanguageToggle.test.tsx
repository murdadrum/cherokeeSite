import { render, screen, fireEvent } from '@testing-library/react';
import {
  LanguageProvider,
  LanguageToggleButton,
  useLanguage,
} from '@/components/LanguageToggle';

function LangDisplay() {
  const { language } = useLanguage();
  return <span data-testid="lang">{language}</span>;
}

describe('LanguageProvider', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('defaults to English', () => {
    render(
      <LanguageProvider>
        <LangDisplay />
      </LanguageProvider>
    );
    expect(screen.getByTestId('lang').textContent).toBe('en');
  });

  it('restores stored language on mount', () => {
    localStorage.setItem('cn-language', 'chr');
    render(
      <LanguageProvider>
        <LangDisplay />
      </LanguageProvider>
    );
    expect(screen.getByTestId('lang').textContent).toBe('chr');
  });
});

describe('LanguageToggleButton', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('toggles language on click', () => {
    render(
      <LanguageProvider>
        <LangDisplay />
        <LanguageToggleButton />
      </LanguageProvider>
    );
    expect(screen.getByTestId('lang').textContent).toBe('en');
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('lang').textContent).toBe('chr');
  });

  it('persists choice to localStorage', () => {
    render(
      <LanguageProvider>
        <LanguageToggleButton />
      </LanguageProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    expect(localStorage.getItem('cn-language')).toBe('chr');
  });
});
