import { exists, mapValues } from '../../runtime.ts';
export interface ListListingsItemPricingByPlatform {
  platform: string;
  amount: string;
  currency: string;
  /**
   * Samples behind the average: marketplace rows (asking) or units sold (sale).
   */
  count: number;
}

export function ListListingsItemPricingByPlatformFromJSON(json: any): ListListingsItemPricingByPlatform {
  return ListListingsItemPricingByPlatformFromJSONTyped(json, false);
}

export function ListListingsItemPricingByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingsItemPricingByPlatform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'amount': json['amount'],
    'currency': json['currency'],
    'count': json['count'],
  };
}

export function ListListingsItemPricingByPlatformToJSON(value?: ListListingsItemPricingByPlatform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'amount': value.amount,
    'currency': value.currency,
    'count': value.count,
  };
}

