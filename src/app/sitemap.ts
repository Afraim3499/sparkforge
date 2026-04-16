import { MetadataRoute } from 'next';
import { allServices } from '@/constants/services';
import { aiServices } from '@/constants/ai-services';
import { caseStudies } from '@/constants/case-studies';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://sparkforgestudio.com';

  // Base pages
  const basePages = [
    '',
    '/about',
    '/work',
    '/ai',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Agency Services
  const agencyServices = allServices.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // AI Services
  const aiLabServices = aiServices.map((service) => ({
    url: `${baseUrl}/ai/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Case Studies
  const workItems = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...basePages, ...agencyServices, ...aiLabServices, ...workItems];
}
