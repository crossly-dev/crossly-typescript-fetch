import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointByIdResponseEligible {
  vaultItemId: string;
  name: string;
  imageUrl?: string | null;
  grade?: string | null;
}

export function GetVaultMarketJointByIdResponseEligibleFromJSON(json: any): GetVaultMarketJointByIdResponseEligible {
  return GetVaultMarketJointByIdResponseEligibleFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseEligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
  };
}

export function GetVaultMarketJointByIdResponseEligibleToJSON(value?: GetVaultMarketJointByIdResponseEligible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
  };
}

