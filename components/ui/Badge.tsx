import { clsx } from 'clsx';

type BadgeVariant =
  | 'Government'
  | 'Culture'
  | 'Health'
  | 'Education'
  | 'Infrastructure'
  | 'Community'
  | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  Government:    'bg-cn-forest-light text-cn-forest',
  Culture:       'bg-cn-earth-light text-cn-earth',
  Health:        'bg-cn-sky-light text-cn-sky',
  Education:     'bg-cn-gold-light text-cn-gold-dark',
  Infrastructure:'bg-gray-100 text-gray-700',
  Community:     'bg-purple-50 text-purple-700',
  default:       'bg-gray-100 text-gray-700',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-body',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
