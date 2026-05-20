import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';
import type { ServiceCategory } from './ServiceGrid';

interface ServiceTileProps {
  slug: string;
  name: string;
  nameChr: string;
  category: ServiceCategory;
  description: string;
  icon: string;
}

const categoryColors: Record<ServiceCategory, string> = {
  Health:         'text-cn-sky bg-cn-sky-light',
  Education:      'text-cn-gold-dark bg-cn-gold-light',
  Government:     'text-cn-forest bg-cn-forest-light',
  Culture:        'text-cn-earth bg-cn-earth-light',
  Community:      'text-purple-700 bg-purple-50',
  Infrastructure: 'text-gray-700 bg-gray-100',
};

export function ServiceTile({
  slug,
  name,
  nameChr,
  category,
  description,
  icon,
}: ServiceTileProps) {
  return (
    <Link
      href={`/services/${slug}`}
      className="flex flex-col p-5 rounded-lg bg-white border border-gray-100 hover:border-cn-forest hover:shadow-md transition-all group"
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3 ${categoryColors[category]}`}>
        <span aria-hidden="true">{icon}</span>
      </div>
      <h3 className="font-display font-bold text-cn-ink group-hover:text-cn-forest transition-colors mb-0.5">
        {name}
      </h3>
      <CherokeeText srLabel={`${name} in Cherokee`} className="text-xs text-cn-muted block mb-2">
        {nameChr}
      </CherokeeText>
      <p className="text-sm text-cn-muted leading-relaxed">{description}</p>
    </Link>
  );
}
