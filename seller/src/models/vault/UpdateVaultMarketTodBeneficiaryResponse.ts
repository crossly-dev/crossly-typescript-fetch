import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketTodBeneficiaryResponse {
  beneficiaries: number;
  removed: number;
}

export function UpdateVaultMarketTodBeneficiaryResponseFromJSON(json: any): UpdateVaultMarketTodBeneficiaryResponse {
  return UpdateVaultMarketTodBeneficiaryResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketTodBeneficiaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketTodBeneficiaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'beneficiaries': json['beneficiaries'],
    'removed': json['removed'],
  };
}

export function UpdateVaultMarketTodBeneficiaryResponseToJSON(value?: UpdateVaultMarketTodBeneficiaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'beneficiaries': value.beneficiaries,
    'removed': value.removed,
  };
}

