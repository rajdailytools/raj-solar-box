import { useEffect } from 'react';

export const SITE_URL = 'https://www.rajsolarbox.online';
export const SITE_NAME = 'RajSolarBox';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({ title, description, path, type = 'website', jsonLd }: SeoConfig) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', SITE_NAME);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingDynamic = document.head.querySelectorAll('script[data-rajsolarbox-ld="true"]');
    existingDynamic.forEach((node) => node.remove());

    if (jsonLd) {
      const payloads = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      payloads.forEach((payload) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-rajsolarbox-ld', 'true');
        script.textContent = JSON.stringify(payload);
        document.head.appendChild(script);
      });
    }
  }, [title, description, path, type, jsonLd]);
}
