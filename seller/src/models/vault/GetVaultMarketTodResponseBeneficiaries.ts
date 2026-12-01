import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTodResponseBeneficiaries {
  units: number;
  valueCents: number;
  id: string;
  fullName: string;
  email: string;
  relationship?: string | null;
  shareBps: number;
  hasAccount: boolean;
}

export function GetVaultMarketTodResponseBeneficiariesFromJSON(json: any): GetVaultMarketTodResponseBeneficiaries {
  return GetVaultMarketTodResponseBeneficiariesFromJSONTyped(json, false);
}

export function GetVaultMarketTodResponseBeneficiariesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseBeneficiaries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'valueCents': json['valueCents'],
    'id': json['id'],
    'fullName': json['fullName'],
    'email': json['email'],
    'relationship': !exists(json, 'relationship') ? undefined : json['relationship'],
    'shareBps': json['shareBps'],
    'hasAccount': json['hasAccount'],
  };
}

export function GetVaultMarketTodResponseBeneficiariesToJSON(value?: GetVaultMarketTodResponseBeneficiaries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'valueCents': value.valueCents,
    'id': value.id,
    'fullName': value.fullName,
    'email': value.email,
    'relationship': value.relationship,
    'shareBps': value.shareBps,
    'hasAccount': value.hasAccount,
  };
}

