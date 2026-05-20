import { clsx } from 'clsx';

interface CherokeeTextProps {
  children: React.ReactNode;
  /** English label read by screen readers instead of the syllabary */
  srLabel?: string;
  className?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3';
}

export function CherokeeText({
  children,
  srLabel,
  className,
  as: Tag = 'span',
}: CherokeeTextProps) {
  return (
    <Tag
      lang="chr"
      className={clsx('font-cherokee', className)}
    >
      {srLabel && <span className="sr-only">{srLabel}</span>}
      <span aria-hidden={!!srLabel}>{children}</span>
    </Tag>
  );
}
