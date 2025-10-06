// Simple in-memory mock data for categories and products

export const categories = [
  { id: 'cat-graphic', name: 'Graphic Tees', slug: 'graphic-tees', image_url: 'https://i.pinimg.com/736x/e4/62/2d/e4622d48a767cf92bc65d7ffad4f2009.jpg' },
  { id: 'cat-plain', name: 'Plain Tees', slug: 'plain-tees', image_url: 'https://i.pinimg.com/1200x/e9/3e/c7/e93ec710deaa1065d06e1fa045c25f9a.jpg' },
  { id: 'cat-oversized', name: 'Oversized Tees', slug: 'oversized-tees', image_url: 'https://i.pinimg.com/1200x/1e/88/1a/1e881afe26014143fddab43fa9d80d1a.jpg' },
  { id: 'cat-sports', name: 'Sports Tees', slug: 'sports-tees', image_url: 'https://i.pinimg.com/736x/1e/03/f9/1e03f969b4676195f96acc21c8f484b9.jpg' },
  { id: 'cat-vneck', name: 'V-Neck Tees', slug: 'v-neck-tees', image_url: 'https://i.pinimg.com/1200x/6c/a2/49/6ca249546fbef3fc86000f116feb444a.jpg' },
  { id: 'cat-long', name: 'Long Sleeve Tees', slug: 'long-sleeve-tees', image_url: 'https://i.pinimg.com/736x/93/25/c9/9325c9a7028aee62ac677868b30bab90.jpg' },
];

export const products = [
  // Plain Tees
  {
    id: 'p-tee-plain-001',
    title: 'Classic Cotton Tee',
    description: 'Soft, breathable cotton tee perfect for everyday wear.',
    price: 19.99,
    image_url: 'https://i.pinimg.com/1200x/a0/d3/8f/a0d38f67edf2461070e83275d4762a0a.jpg',
    category_id: 'cat-plain',
    is_featured: true,
    is_active: true,
    created_at: '2025-01-10T10:00:00Z',
    available_sizes: ['S', 'M', 'L', 'XL'],
    stock_xs: 0, stock_s: 12, stock_m: 22, stock_l: 15, stock_xl: 8, stock_xxl: 0,
  },
  {
    id: 'p-tee-plain-002',
    title: 'Premium Crew Neck Tee',
    description: 'Everyday essential with a refined crew neckline.',
    price: 21.5,
    image_url: 'https://i.pinimg.com/1200x/87/9e/8d/879e8d332debdab5e6217a43440bdcee.jpg',
    category_id: 'cat-plain',
    is_featured: false,
    is_active: true,
    created_at: '2025-02-15T14:00:00Z',
    available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock_xs: 5, stock_s: 10, stock_m: 18, stock_l: 12, stock_xl: 6, stock_xxl: 0,
  },
  // Oversized
  {
    id: 'p-tee-oversized-001',
    title: 'Premium Oversized Tee',
    description: 'Relaxed fit premium tee with a soft hand-feel.',
    price: 24.5,
    image_url: 'https://i.pinimg.com/1200x/7a/23/63/7a2363612f990e9c31f6d4124375d7c3.jpg',
    category_id: 'cat-oversized',
    is_featured: true,
    is_active: true,
    created_at: '2025-02-05T12:00:00Z',
    available_sizes: ['M', 'L', 'XL'],
    stock_xs: 0, stock_s: 0, stock_m: 9, stock_l: 6, stock_xl: 3, stock_xxl: 0,
  },
  {
    id: 'p-tee-oversized-002',
    title: 'Heavyweight Oversized Tee',
    description: 'Boxy cut with heavyweight fabric and dropped shoulders.',
    price: 27.0,
    image_url: 'https://i.pinimg.com/1200x/be/db/53/bedb535907226da5667bfc7dda7733f9.jpg',
    category_id: 'cat-oversized',
    is_featured: false,
    is_active: true,
    created_at: '2025-03-01T11:00:00Z',
    available_sizes: ['S', 'M', 'L', 'XL'],
    stock_xs: 0, stock_s: 8, stock_m: 14, stock_l: 9, stock_xl: 4, stock_xxl: 0,
  },
  // Graphic Tees
  {
    id: 'p-tee-graphic-001',
    title: 'Retro Graphic Tee',
    description: 'Vintage-inspired print with vibrant colors.',
    price: 22.0,
    image_url: 'https://i.pinimg.com/1200x/6e/df/a6/6edfa674b2984fae4f0d444e3e0321d1.jpg',
    category_id: 'cat-graphic',
    is_featured: true,
    is_active: true,
    created_at: '2025-03-12T09:00:00Z',
    available_sizes: ['S', 'M', 'L'],
    stock_xs: 0, stock_s: 7, stock_m: 11, stock_l: 6, stock_xl: 0, stock_xxl: 0,
  },
  {
    id: 'p-tee-graphic-002',
    title: 'Ravin Mens Buttoned Neck Dark Beige Knitted Polo Shirt Modern',
    description: 'Buttoned neck with modern knitted finish in dark beige.',
    price: 25.0,
    image_url: 'https://m.media-amazon.com/images/I/81GmFEhrSfL._AC_SY606_.jpg',
    category_id: 'cat-graphic',
    is_featured: false,
    is_active: true,
    created_at: '2025-04-02T15:00:00Z',
    available_sizes: ['XS', 'S', 'M', 'L'],
    stock_xs: 4, stock_s: 9, stock_m: 12, stock_l: 7, stock_xl: 0, stock_xxl: 0,
  },
  // Sports Tees
  {
    id: 'p-tee-sports-001',
    title: 'DryFit Sports Tee',
    description: 'Moisture-wicking fabric to keep you cool during workouts.',
    price: 25.0,
    image_url: 'https://i.pinimg.com/1200x/a3/70/8d/a3708dc055e41226c0ce53bd048edd73.jpg',
    category_id: 'cat-sports',
    is_featured: false,
    is_active: true,
    created_at: '2025-03-25T10:30:00Z',
    available_sizes: ['S', 'M', 'L', 'XL'],
    stock_xs: 0, stock_s: 10, stock_m: 15, stock_l: 10, stock_xl: 5, stock_xxl: 0,
  },
  {
    id: 'p-tee-sports-002',
    title: 'Performance Running Tee',
    description: 'Ultra-light tee designed for long distance comfort.',
    price: 28.0,
    image_url: 'https://i.pinimg.com/1200x/70/cf/3b/70cf3b9388a879623294c297bf0450ec.jpg',
    category_id: 'cat-sports',
    is_featured: true,
    is_active: true,
    created_at: '2025-04-10T08:45:00Z',
    available_sizes: ['M', 'L', 'XL'],
    stock_xs: 0, stock_s: 0, stock_m: 10, stock_l: 8, stock_xl: 6, stock_xxl: 0,
  },
  // V-Neck
  {
    id: 'p-tee-vneck-001',
    title: 'Classic V-Neck Tee',
    description: 'Timeless V-neck with a flattering silhouette.',
    price: 21.0,
    image_url: 'https://i.pinimg.com/1200x/e7/26/ea/e726ea714c95c7bd7efbf6dd4a490c93.jpg',
    category_id: 'cat-vneck',
    is_featured: false,
    is_active: true,
    created_at: '2025-02-22T10:00:00Z',
    available_sizes: ['S', 'M', 'L', 'XL'],
    stock_xs: 0, stock_s: 9, stock_m: 14, stock_l: 11, stock_xl: 5, stock_xxl: 0,
  },
  // Long Sleeve
  {
    id: 'p-tee-long-001',
    title: 'Long Sleeve Tee',
    description: 'Lightweight long sleeve for transitional weather.',
    price: 26.0,
    image_url: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1400&auto=format&fit=crop',
    category_id: 'cat-long',
    is_featured: false,
    is_active: true,
    created_at: '2025-03-05T09:30:00Z',
    available_sizes: ['S', 'M', 'L'],
    stock_xs: 0, stock_s: 6, stock_m: 10, stock_l: 6, stock_xl: 0, stock_xxl: 0,
  },
  {
    id: 'p-tee-long-002',
    title: 'Thermal Long Sleeve Tee',
    description: 'Warm thermal knit for cooler days.',
    price: 29.0,
    image_url: 'https://i.pinimg.com/1200x/e2/98/b8/e298b8409523991a7cc2c0a52a53f8ac.jpg',
    category_id: 'cat-long',
    is_featured: false,
    is_active: true,
    created_at: '2025-03-18T13:15:00Z',
    available_sizes: ['M', 'L', 'XL'],
    stock_xs: 0, stock_s: 0, stock_m: 7, stock_l: 8, stock_xl: 5, stock_xxl: 0,
  },
];

export const getCategories = () => Promise.resolve(categories);

export const getCategoryBySlug = (slug) => Promise.resolve(categories.find(c => c.slug === slug));
export const getCategoryNameById = (id) => Promise.resolve((categories.find(c => c.id === id) || {}).name);

export const getProducts = (filters = {}) => {
  let list = products.filter(p => p.is_active);
  if (filters.category) list = list.filter(p => p.category_id === filters.category);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (filters.minPrice != null && filters.minPrice !== '') list = list.filter(p => p.price >= Number(filters.minPrice));
  if (filters.maxPrice != null && filters.maxPrice !== '') list = list.filter(p => p.price <= Number(filters.maxPrice));
  if (filters.size) list = list.filter(p => (p.available_sizes || []).includes(filters.size));
  // Sorting
  const sortBy = filters.sortBy || 'created_at';
  const sortOrder = (filters.sortOrder || 'desc').toLowerCase();
  list.sort((a, b) => {
    let aVal, bVal;
    switch (sortBy) {
      case 'price':
        aVal = a.price; bVal = b.price; break;
      case 'title':
        aVal = a.title.toLowerCase(); bVal = b.title.toLowerCase(); break;
      default:
        aVal = new Date(a.created_at).getTime(); bVal = new Date(b.created_at).getTime();
    }
    const res = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
    return sortOrder === 'asc' ? res : -res;
  });
  return Promise.resolve(list);
};

export const getFeaturedProducts = () => Promise.resolve(products.filter(p => p.is_featured && p.is_active).slice(0, 6));

export const getProduct = (id) => Promise.resolve(products.find(p => p.id === id));

export const getProductsByIds = (ids = []) => {
  const set = new Set(ids);
  return Promise.resolve(products.filter(p => set.has(p.id)));
};