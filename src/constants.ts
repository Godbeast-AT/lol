import { PDF } from './types';

export const MOCK_PDFS: PDF[] = [
  {
    id: '1',
    title: 'The Art of Minimalist Living',
    description: 'A comprehensive guide to simplifying your life, reducing clutter, and finding peace in the modern world. This PDF covers everything from decluttering your home to managing your digital life.',
    price: 19.99,
    rating: 4.8,
    download_count: 1250,
    seller_name: 'Elena Rivers',
    seller_avatar: 'https://picsum.photos/seed/elena/100/100',
    thumbnail_url: 'https://picsum.photos/seed/minimalist/400/600',
    category: 'Lifestyle',
    file_url: '#',
    created_at: '2026-03-15T00:00:00Z',
    reviews: [
      {
        id: 'r1',
        user_name: 'Alex Chen',
        user_avatar: 'https://picsum.photos/seed/alex/100/100',
        rating: 5,
        comment: 'Life-changing advice. The section on digital decluttering was particularly helpful.',
        created_at: '2026-03-15T00:00:00Z'
      },
      {
        id: 'r2',
        user_name: 'Sarah Miller',
        user_avatar: 'https://picsum.photos/seed/sarah/100/100',
        rating: 4,
        comment: 'Very practical tips. I wish there was more on sustainable living though.',
        created_at: '2026-03-20T00:00:00Z'
      }
    ]
  },
  {
    id: '2',
    title: 'Advanced React Patterns',
    description: 'Master the most powerful patterns in React development. From Higher-Order Components to Render Props and Compound Components, this guide will elevate your coding skills.',
    price: 49.99,
    rating: 4.9,
    download_count: 3400,
    seller_name: 'Tech Master',
    seller_avatar: 'https://picsum.photos/seed/tech/100/100',
    thumbnail_url: 'https://picsum.photos/seed/react/400/600',
    category: 'Programming',
    file_url: '#',
    created_at: '2026-03-10T00:00:00Z',
    reviews: []
  },
  {
    id: '3',
    title: 'Gourmet Plant-Based Recipes',
    description: 'Discover over 50 delicious and healthy plant-based recipes that don\'t compromise on flavor. Perfect for both beginners and seasoned cooks.',
    price: 14.50,
    rating: 4.7,
    download_count: 890,
    seller_name: 'Chef Green',
    seller_avatar: 'https://picsum.photos/seed/chef/100/100',
    thumbnail_url: 'https://picsum.photos/seed/food/400/600',
    category: 'Cooking',
    file_url: '#',
    created_at: '2026-03-12T00:00:00Z',
    reviews: []
  }
];
