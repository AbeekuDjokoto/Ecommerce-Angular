import { DOCUMENT, inject, Injectable, REQUEST } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SeoData } from '../models/seo-data';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SeoManager {
  title = inject(Title);
  meta = inject(Meta);
  router = inject(Router);
  request = inject(REQUEST, { optional: true });
  document = inject(DOCUMENT);

  private readonly siteName = 'Modern Store';
  private readonly defaultImage =
    'https://plus.unsplash.com/premium_photo-1677158265072-5d15db9e23b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBibHVldG9vdGglMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww';

  updateSeoTags(seoData: SeoData) {
    this.title.setTitle(`${seoData.title} | ${this.siteName}`);
    this.meta.updateTag({ name: 'description', content: seoData.description });

    let origin = '';
    if (this.request) {
      const headers = this.request.headers as Headers | undefined;
      const protocal =
        (headers?.get('x-forwarded-proto') || this.request.url.split(':')[0] || 'https') + '://';
      const host = headers?.get('x-forwarded-host') || headers?.get('host') || '';
      origin = host ? `${protocal}${host}` : '';
    } else if (typeof window !== 'undefined') {
      origin = window.location.origin;
    }

    const fullUrl = `${origin}${this.router.url}`;

    let canonicalUrl = this.document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (!canonicalUrl) {
      canonicalUrl = this.document.createElement('link');
      canonicalUrl.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonicalUrl);
    }
    canonicalUrl.setAttribute('href', fullUrl);

    const imageUrl = seoData.image || this.defaultImage;

    this.meta.updateTag({ name: 'og:type', content: seoData.type || 'website' });
    this.meta.updateTag({ name: 'og:site_name', content: this.siteName });
    this.meta.updateTag({ name: 'og:title', content: seoData.title });
    this.meta.updateTag({ name: 'og:description', content: seoData.description });
    this.meta.updateTag({ name: 'og:url', content: fullUrl });
    this.meta.updateTag({ name: 'og:image', content: imageUrl });
    this.meta.updateTag({ name: 'og:image:width', content: '1200' });
    this.meta.updateTag({ name: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'og:image:alt', content: seoData.title });
    this.meta.updateTag({ name: 'og:locale', content: 'en_US' });
  }
}
