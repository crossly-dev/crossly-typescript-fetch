import { exists, mapValues } from '../../runtime.ts';
/**
 * The store's rules (Settings › Shipping › Protection).
 */
export interface GetOrderShippingProtectionResponseDefaults {
  /**
   * Insure every order whose total is at least this (cents); null = never insure by default.
   */
  insureOverCents?: number | null;
  /**
   * Ask for a signature on every order whose total is at least this (cents); null = never by default.
   */
  signatureOverCents?: number | null;
  /**
   * The signature that rule asks for.
   */
  signatureType: GetOrderShippingProtectionResponseDefaultsSignatureTypeEnum;
}

export enum GetOrderShippingProtectionResponseDefaultsSignatureTypeEnum {
  Standard = 'standard',
  Adult = 'adult'
}

export function GetOrderShippingProtectionResponseDefaultsFromJSON(json: any): GetOrderShippingProtectionResponseDefaults {
  return GetOrderShippingProtectionResponseDefaultsFromJSONTyped(json, false);
}

export function GetOrderShippingProtectionResponseDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShippingProtectionResponseDefaults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'insureOverCents': !exists(json, 'insureOverCents') ? undefined : json['insureOverCents'],
    'signatureOverCents': !exists(json, 'signatureOverCents') ? undefined : json['signatureOverCents'],
    'signatureType': json['signatureType'],
  };
}

export function GetOrderShippingProtectionResponseDefaultsToJSON(value?: GetOrderShippingProtectionResponseDefaults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'insureOverCents': value.insureOverCents,
    'signatureOverCents': value.signatureOverCents,
    'signatureType': value.signatureType,
  };
}

