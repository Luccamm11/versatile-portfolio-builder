import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
}

export function usePageSeo({
  title,
  description,
  canonicalPath,
  ogTitle,
  ogDescription,
}: PageSeoOptions) {
  useEffect(() => {
    const fullUrl = `https://www.luccam.com.br${canonicalPath}`;
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', ogTitle ?? title);
    setMeta('meta[property="og:description"]', ogDescription ?? description);
    setMeta('meta[property="og:url"]', fullUrl);
    setMeta('meta[name="twitter:title"]', ogTitle ?? title);
    setMeta('meta[name="twitter:description"]', ogDescription ?? description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = fullUrl;
  }, [title, description, canonicalPath, ogTitle, ogDescription]);
}
