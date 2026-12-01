import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradeToVaultListRequest {
  priceCents: number;
  gradeKey: string;
  confirm: boolean;
}

export function CreateVaultMarketGradeToVaultListRequestFromJSON(json: any): CreateVaultMarketGradeToVaultListRequest {
  return CreateVaultMarketGradeToVaultListRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradeToVaultListRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradeToVaultListRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'gradeKey': json['gradeKey'],
    'confirm': json['confirm'],
  };
}

export function CreateVaultMarketGradeToVaultListRequestToJSON(value?: CreateVaultMarketGradeToVaultListRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'gradeKey': value.gradeKey,
    'confirm': value.confirm,
  };
}

