import type { MetadataRoute } from 'next';
import { siteUrl } from '@/content/company';
import { products } from '@/content/products';
import { promos } from '@/content/promos';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/energie',
    '/energie/groupes-electrogenes',
    '/energie/renouvelables',
    '/sante',
    '/mobilite',
    '/btp-agro',
    '/services',
    '/realisations',
    '/actualites',
    '/a-propos',
    '/contact',
    '/mentions-legales',
    '/credits',
    ...promos.filter((p) => p.detail).map((p) => `/actualites/${p.id}`),
    ...products.map((p) => `/energie/groupes-electrogenes/${p.slug}`),
  ];
  return routes.map((r) => ({ url: `${siteUrl}${r}`, lastModified: new Date() }));
}
