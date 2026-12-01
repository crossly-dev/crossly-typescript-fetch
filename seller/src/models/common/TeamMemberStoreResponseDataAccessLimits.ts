import { exists, mapValues } from '../../runtime.ts';
export interface TeamMemberStoreResponseDataAccessLimits {
  refundCapCents?: number | null;
  discountCapPct?: number | null;
  adSpendCapCents?: number | null;
  marketplaces?: Array<string> | null;
}

export function TeamMemberStoreResponseDataAccessLimitsFromJSON(json: any): TeamMemberStoreResponseDataAccessLimits {
  return TeamMemberStoreResponseDataAccessLimitsFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseDataAccessLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataAccessLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundCapCents': !exists(json, 'refundCapCents') ? undefined : json['refundCapCents'],
    'discountCapPct': !exists(json, 'discountCapPct') ? undefined : json['discountCapPct'],
    'adSpendCapCents': !exists(json, 'adSpendCapCents') ? undefined : json['adSpendCapCents'],
    'marketplaces': !exists(json, 'marketplaces') ? undefined : json['marketplaces'],
  };
}

export function TeamMemberStoreResponseDataAccessLimitsToJSON(value?: TeamMemberStoreResponseDataAccessLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundCapCents': value.refundCapCents,
    'discountCapPct': value.discountCapPct,
    'adSpendCapCents': value.adSpendCapCents,
    'marketplaces': value.marketplaces,
  };
}

