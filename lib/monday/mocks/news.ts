import type { NewsItem } from '../types';

export const mockNews: NewsItem[] = [
  {
    id: 'news-001',
    headline: 'Cherokee Nation Expands W.W. Hastings Hospital Emergency Services',
    category: 'Health',
    publishDate: new Date('2026-05-18'),
    imageUrl: 'https://placehold.co/800x450?text=Health+News',
    body: `# Emergency Services Expansion\n\nThe Cherokee Nation Health Services has announced a major expansion of emergency services at W.W. Hastings Hospital in Tahlequah. The $12 million project will add 20 new exam rooms and modernize imaging equipment...\n\nThis expansion is expected to serve an additional 15,000 patients annually.`,
    excerpt:
      'Cherokee Nation Health Services announces a $12 million expansion of emergency services at W.W. Hastings Hospital in Tahlequah.',
    status: 'Published',
    featured: true,
  },
  {
    id: 'news-002',
    headline: 'Cherokee Language Immersion School Celebrates 25 Years',
    category: 'Education',
    publishDate: new Date('2026-05-15'),
    imageUrl: 'https://placehold.co/800x450?text=Education+News',
    body: `# 25 Years of Language Revitalization\n\nThe Durbin Feeling Cherokee Language Immersion School marked its 25th anniversary this week with a celebration attended by Principal Chief Chuck Hoskin Jr. and hundreds of students and families...\n\nThe school has graduated over 1,200 fluent Cherokee speakers since its founding.`,
    excerpt:
      'The Durbin Feeling Cherokee Language Immersion School celebrates 25 years of preserving and growing the Cherokee language.',
    status: 'Published',
    featured: true,
  },
  {
    id: 'news-003',
    headline: 'Cherokee Nation Congressional Delegation Secures Infrastructure Funding',
    category: 'Government',
    publishDate: new Date('2026-05-12'),
    imageUrl: 'https://placehold.co/800x450?text=Government+News',
    body: `# Infrastructure Investment\n\nThe Cherokee Nation Congressional Delegation has secured $47 million in federal infrastructure funding for water system improvements across northeastern Oklahoma...\n\nThe funding will benefit an estimated 23,000 households in the Cherokee Nation Reservation area.`,
    excerpt:
      'Cherokee Nation Congressional Delegation secures $47 million in federal funding for water infrastructure improvements.',
    status: 'Published',
    featured: false,
  },
  {
    id: 'news-004',
    headline: 'National Holiday Celebration Returns to Tahlequah This September',
    category: 'Culture',
    publishDate: new Date('2026-05-10'),
    imageUrl: 'https://placehold.co/800x450?text=Culture+News',
    body: `# National Holiday 2026\n\nThe Cherokee Nation National Holiday will return to Tahlequah's Northeastern State University campus September 4–7, 2026. This year's theme is "ᎠᎦᏖᏃ ᎠᏂᎩᏚᏩᎩ" — "Strong Cherokee People."\n\nFestivities will include traditional stomp dances, art exhibitions, and a parade through downtown Tahlequah.`,
    excerpt:
      "The 2026 Cherokee Nation National Holiday is set for September 4–7 in Tahlequah, themed 'Strong Cherokee People.'",
    status: 'Published',
    featured: true,
  },
  {
    id: 'news-005',
    headline: 'Cherokee Nation Housing Authority Opens New Affordable Housing Complex',
    category: 'Infrastructure',
    publishDate: new Date('2026-05-08'),
    imageUrl: 'https://placehold.co/800x450?text=Infrastructure+News',
    body: `# New Housing Complex\n\nThe Cherokee Nation Housing Authority has opened the Ꮳꮃꭹ Apartments, a 48-unit affordable housing complex in Stilwell, Oklahoma. The development provides housing for low-to-moderate income Cherokee citizens...\n\nAll units are Energy Star certified and include Cherokee cultural design elements.`,
    excerpt:
      'Cherokee Nation Housing Authority opens the Ꮳꮃꭹ Apartments, a 48-unit affordable housing complex in Stilwell.',
    status: 'Published',
    featured: false,
  },
  {
    id: 'news-006',
    headline: 'Head Start Program Receives Expanded Federal Grant',
    category: 'Education',
    publishDate: new Date('2026-05-05'),
    imageUrl: 'https://placehold.co/800x450?text=Education+News+2',
    body: `# Head Start Grant Expansion\n\nThe Cherokee Nation Head Start program has received an expanded federal grant of $8.2 million, enabling two new program sites in rural Cherokee communities...\n\nThe expansion will serve an additional 320 children ages 3–5.`,
    excerpt:
      'Cherokee Nation Head Start receives an $8.2 million federal grant to expand services to rural communities.',
    status: 'Published',
    featured: false,
  },
  {
    id: 'news-007',
    headline: 'OsiyoTV Launches New Series on Cherokee Veterans\' Stories',
    category: 'Culture',
    publishDate: new Date('2026-05-01'),
    imageUrl: 'https://placehold.co/800x450?text=OsiyoTV+News',
    body: `# Veterans' Stories Series\n\nOsiyoTV, the Cherokee Nation's digital television network, is premiering "Warrior Spirit," a six-part documentary series honoring Cherokee Nation veterans...\n\nThe series debuts May 26 and will be available free at OsiyoTV.com.`,
    excerpt:
      'OsiyoTV premieres "Warrior Spirit," a six-part documentary series honoring Cherokee Nation veterans.',
    status: 'Published',
    featured: false,
  },
  {
    id: 'news-008',
    headline: 'Cherokee Nation Behavioral Health Opens New Wellness Center',
    category: 'Health',
    publishDate: new Date('2026-04-28'),
    imageUrl: 'https://placehold.co/800x450?text=Wellness+Center',
    body: `# New Wellness Center\n\nCherokee Nation Behavioral Health has opened the Ꮒꭶꮫꭲ Wellness Center in Claremore, providing integrated mental health and substance use treatment services...\n\nThe center is open to all Cherokee Nation citizens and their families.`,
    excerpt:
      'Cherokee Nation Behavioral Health opens the Ꮒꭶꮫꭲ Wellness Center in Claremore, offering integrated mental health services.',
    status: 'Published',
    featured: false,
  },
];
