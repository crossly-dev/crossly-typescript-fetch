import { exists, mapValues } from '../../runtime.ts';
export interface GetStoreCreditPolicyResponseData {
  /**
   * Days newly issued credit lasts; null = never expires.
   */
  expiryDays?: number | null;
  /**
   * Bonus on a return refunded as store credit, basis points (1000 = +10%).
   */
  returnBonusBps: number;
}

export function GetStoreCreditPolicyResponseDataFromJSON(json: any): GetStoreCreditPolicyResponseData {
  return GetStoreCreditPolicyResponseDataFromJSONTyped(json, false);
}

export function GetStoreCreditPolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditPolicyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expiryDays': !exists(json, 'expiryDays') ? undefined : json['expiryDays'],
    'returnBonusBps': json['returnBonusBps'],
  };
}

export function GetStoreCreditPolicyResponseDataToJSON(value?: GetStoreCreditPolicyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expiryDays': value.expiryDays,
    'returnBonusBps': value.returnBonusBps,
  };
}

