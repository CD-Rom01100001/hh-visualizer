export const paths = {
  home: '/',
  search: '/search',
  vacancy: (id: ':id') => `vacancy/${id}`,
  favorites: '/favorites',
} as const