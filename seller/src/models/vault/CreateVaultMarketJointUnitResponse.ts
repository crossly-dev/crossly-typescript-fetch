import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointUnitResponse {
  added: number;
  vaultItemIds: Array<string>;
}

export function CreateVaultMarketJointUnitResponseFromJSON(json: any): CreateVaultMarketJointUnitResponse {
  return CreateVaultMarketJointUnitResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointUnitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointUnitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'added': json['added'],
    'vaultItemIds': json['vaultItemIds'],
  };
}

export function CreateVaultMarketJointUnitResponseToJSON(value?: CreateVaultMarketJointUnitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'added': value.added,
    'vaultItemIds': value.vaultItemIds,
  };
}

