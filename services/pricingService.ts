import { Product, PricingTier } from '../types';

export const calculateVolumePrice = (basePrice: number, quantity: number, tiers: PricingTier[]): number => {
  // Sort tiers by quantity descending to find the highest applicable tier
  const sortedTiers = [...tiers].sort((a, b) => b.minQty - a.minQty);
  
  const applicableTier = sortedTiers.find(tier => quantity >= tier.minQty);
  
  if (!applicableTier) return basePrice;
  
  const discountAmount = basePrice * (applicableTier.discountPercent / 100);
  return Number((basePrice - discountAmount).toFixed(2));
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);
};