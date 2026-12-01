import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketTodClaimObjectResponse {
  id: string;
  status: string;
  estateUnlocked: boolean;
}

export function CreateVaultMarketTodClaimObjectResponseFromJSON(json: any): CreateVaultMarketTodClaimObjectResponse {
  return CreateVaultMarketTodClaimObjectResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketTodClaimObjectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketTodClaimObjectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'estateUnlocked': json['estateUnlocked'],
  };
}

export function CreateVaultMarketTodClaimObjectResponseToJSON(value?: CreateVaultMarketTodClaimObjectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'estateUnlocked': value.estateUnlocked,
  };
}

