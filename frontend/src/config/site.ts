export const siteConfig = {
  name: 'Invigro',
  description: 'Premium dog food for every breed, every age, every meal.',
  supportEmail: 'support@invigropetfoods.com',
} as const

export type SiteConfig = typeof siteConfig
