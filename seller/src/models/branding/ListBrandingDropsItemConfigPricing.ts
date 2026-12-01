import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigPricing {
  discountCodesAllowed: boolean;
  cbxAccepted: boolean;
  priceCents?: number | null;
  memberPriceCents?: number | null;
  rewardsMultiplierBps?: number | null;
}

export function ListBrandingDropsItemConfigPricingFromJSON(json: any): ListBrandingDropsItemConfigPricing {
  return ListBrandingDropsItemConfigPricingFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigPricingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigPricing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'discountCodesAllowed': json['discountCodesAllowed'],
    'cbxAccepted': json['cbxAccepted'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'memberPriceCents': !exists(json, 'memberPriceCents') ? undefined : json['memberPriceCents'],
    'rewardsMultiplierBps': !exists(json, 'rewardsMultiplierBps') ? undefined : json['rewardsMultiplierBps'],
  };
}

export function ListBrandingDropsItemConfigPricingToJSON(value?: ListBrandingDropsItemConfigPricing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'discountCodesAllowed': value.discountCodesAllowed,
    'cbxAccepted': value.cbxAccepted,
    'priceCents': value.priceCents,
    'memberPriceCents': value.memberPriceCents,
    'rewardsMultiplierBps': value.rewardsMultiplierBps,
  };
}

