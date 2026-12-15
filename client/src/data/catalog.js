import pofCatalog from './pofCollectionCatalog.json';
import pofCategories from './pofCategories.json';

export const API = import.meta.env.VITE_API_URL || (['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:4000' : '');
export const categories = pofCategories;
export const menuItems = [['Home', '/'], ['Shop', '/shop'], ['About POF Collections', '/about'], ['Two-piece sets', '/category/Two-piece%20sets'], ['Girls styles', '/category/Girls%E2%80%99%20styles'], ['Blog', '/blog'], ['FAQ', '/faq']];
export const fallbackBrands = [];
export const starter = pofCatalog;
