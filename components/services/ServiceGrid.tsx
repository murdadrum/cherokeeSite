'use client';

import { useState } from 'react';
import { ServiceTile } from './ServiceTile';

export type ServiceCategory =
  | 'Health'
  | 'Education'
  | 'Government'
  | 'Culture'
  | 'Community'
  | 'Infrastructure';

export interface ServiceDefinition {
  slug: string;
  name: string;
  nameChr: string;
  category: ServiceCategory;
  description: string;
  icon: string;
}

interface ServiceGridProps {
  services: ServiceDefinition[];
  defaultCategory?: ServiceCategory;
}

const ALL_CATEGORIES: ServiceCategory[] = [
  'Health',
  'Education',
  'Government',
  'Culture',
  'Community',
  'Infrastructure',
];

export function ServiceGrid({ services, defaultCategory }: ServiceGridProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ServiceCategory | 'All'>(
    defaultCategory ?? 'All'
  );

  const filtered = services.filter((svc) => {
    const matchesCategory = category === 'All' || svc.category === category;
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      svc.name.toLowerCase().includes(term) ||
      svc.description.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Search + filter toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <label className="sr-only" htmlFor="service-search">
          Search services
        </label>
        <input
          id="service-search"
          type="search"
          placeholder="Search services…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-sm font-body focus:outline-none focus:ring-2 focus:ring-cn-forest focus:border-transparent"
        />

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory('All')}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              category === 'All'
                ? 'bg-cn-forest text-white'
                : 'bg-gray-100 text-cn-ink hover:bg-cn-forest-light'
            }`}
          >
            All
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                category === cat
                  ? 'bg-cn-forest text-white'
                  : 'bg-gray-100 text-cn-ink hover:bg-cn-forest-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-cn-muted text-center py-12">
          No services found. Try a different search term or category.
        </p>
      ) : (
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          role="list"
          aria-live="polite"
          aria-atomic="false"
        >
          {filtered.map((svc) => (
            <li key={svc.slug}>
              <ServiceTile {...svc} />
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-sm text-cn-muted text-right">
        {filtered.length} of {services.length} services
      </p>
    </div>
  );
}
