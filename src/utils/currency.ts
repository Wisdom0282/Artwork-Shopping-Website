import siteConfig from '../config/site-config';

export function formatPrice(amount: number): string {
  return `${siteConfig.currency.symbol}${amount.toLocaleString('en-NG')}`;
}

export function calculateShipping(subtotal: number): number {
  if (subtotal >= siteConfig.shipping.freeShippingThreshold) {
    return 0;
  }
  return siteConfig.shipping.flatRate;
}
