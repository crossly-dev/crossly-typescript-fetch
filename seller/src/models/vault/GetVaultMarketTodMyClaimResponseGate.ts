import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTodMyClaimResponseGate {
  open: boolean;
  missing: Array<string>;
  termsVersion?: string | null;
  terms: Array<string>;
  waitDays: number;
  maxBeneficiaries: number;
}

export function GetVaultMarketTodMyClaimResponseGateFromJSON(json: any): GetVaultMarketTodMyClaimResponseGate {
  return GetVaultMarketTodMyClaimResponseGateFromJSONTyped(json, false);
}

export function GetVaultMarketTodMyClaimResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodMyClaimResponseGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'missing': json['missing'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'terms': json['terms'],
    'waitDays': json['waitDays'],
    'maxBeneficiaries': json['maxBeneficiaries'],
  };
}

export function GetVaultMarketTodMyClaimResponseGateToJSON(value?: GetVaultMarketTodMyClaimResponseGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'missing': value.missing,
    'termsVersion': value.termsVersion,
    'terms': value.terms,
    'waitDays': value.waitDays,
    'maxBeneficiaries': value.maxBeneficiaries,
  };
}

