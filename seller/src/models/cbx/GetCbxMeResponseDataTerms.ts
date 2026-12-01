import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxMeResponseDataTerms {
  earnRateBps: number;
  purchaseMaturationDays: number;
  claimMinCents: number;
  withdrawalFeeBps: number;
  withdrawalFeeMinCents: number;
  withdrawalFeeMaxCents: number;
  inactivityExpiryDays: number;
  claimsEnabled: boolean;
}

export function GetCbxMeResponseDataTermsFromJSON(json: any): GetCbxMeResponseDataTerms {
  return GetCbxMeResponseDataTermsFromJSONTyped(json, false);
}

export function GetCbxMeResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxMeResponseDataTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'earnRateBps': json['earnRateBps'],
    'purchaseMaturationDays': json['purchaseMaturationDays'],
    'claimMinCents': json['claimMinCents'],
    'withdrawalFeeBps': json['withdrawalFeeBps'],
    'withdrawalFeeMinCents': json['withdrawalFeeMinCents'],
    'withdrawalFeeMaxCents': json['withdrawalFeeMaxCents'],
    'inactivityExpiryDays': json['inactivityExpiryDays'],
    'claimsEnabled': json['claimsEnabled'],
  };
}

export function GetCbxMeResponseDataTermsToJSON(value?: GetCbxMeResponseDataTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'earnRateBps': value.earnRateBps,
    'purchaseMaturationDays': value.purchaseMaturationDays,
    'claimMinCents': value.claimMinCents,
    'withdrawalFeeBps': value.withdrawalFeeBps,
    'withdrawalFeeMinCents': value.withdrawalFeeMinCents,
    'withdrawalFeeMaxCents': value.withdrawalFeeMaxCents,
    'inactivityExpiryDays': value.inactivityExpiryDays,
    'claimsEnabled': value.claimsEnabled,
  };
}

