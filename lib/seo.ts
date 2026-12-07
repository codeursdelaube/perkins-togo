import { company, phones, siteUrl } from '@/content/company';
import type { Product } from '@/content/types';

const allPhones = [phones.main, phones.switchboard, phones.perkins].map((p) => `+${p.e164}`);

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: company.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-first-motors.png`,
  description: company.description,
  telephone: allPhones,
  sameAs: [company.social.tiktok, company.social.tiktokCommercial],
};

export const localBusinessLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}/#localbusiness`,
  name: company.name,
  image: `${siteUrl}/brand/logo-first-motors.png`,
  url: siteUrl,
  telephone: allPhones,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    postOfficeBoxNumber: company.address.po,
    addressLocality: company.address.city,
    addressCountry: company.address.countryCode,
  },
  areaServed: 'Togo',
  parentOrganization: { '@id': `${siteUrl}/#organization` },
  ...(company.email ? { email: company.email } : {}),
};

export const productLd = (p: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  category: 'Groupe électrogène',
  brand: { '@type': 'Brand', name: 'Perkins' },
  url: `${siteUrl}/energie/groupes-electrogenes/${p.slug}`,
  additionalProperty: p.specs.map((s) => ({
    '@type': 'PropertyValue',
    name: s.label,
    value: s.value,
  })),
  seller: { '@id': `${siteUrl}/#organization` },
});
