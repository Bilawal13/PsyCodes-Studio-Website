import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.psycodestudio.tech'
).replace(/\/+$/, '');

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'PsyCodes Studio — Code. Create. Automate.',
  description = 'Independent creative technology studio turning ideas into digital products — web platforms, mobile apps, AI automation, games, and cloud infrastructure.',
  image = '/assets/branding/psycodes_social_banner.jpg',
  url,
}) => {
  useEffect(() => {
    const formattedTitle = title.includes('PsyCodes Studio')
      ? title
      : `${title} | PsyCodes Studio`;
    document.title = formattedTitle;

    const canonicalUrl = url
      ? toAbsoluteUrl(url)
      : `${SITE_URL}${window.location.pathname}`;
    const absoluteImage = toAbsoluteUrl(image);

    const setNamedMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setPropertyMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setNamedMeta('description', description);
    setNamedMeta('twitter:card', 'summary_large_image');
    setNamedMeta('twitter:title', formattedTitle);
    setNamedMeta('twitter:description', description);
    setNamedMeta('twitter:image', absoluteImage);

    setPropertyMeta('og:type', 'website');
    setPropertyMeta('og:site_name', 'PsyCodes Studio');
    setPropertyMeta('og:title', formattedTitle);
    setPropertyMeta('og:description', description);
    setPropertyMeta('og:image', absoluteImage);
    setPropertyMeta('og:url', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, image, url]);

  return null;
};

export default SEO;
