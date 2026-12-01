import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointUnitRemoveResponse {
  removed: number;
  vaultItemIds: Array<string>;
}

export function CreateVaultMarketJointUnitRemoveResponseFromJSON(json: any): CreateVaultMarketJointUnitRemoveResponse {
  return CreateVaultMarketJointUnitRemoveResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointUnitRemoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointUnitRemoveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
    'vaultItemIds': json['vaultItemIds'],
  };
}

export function CreateVaultMarketJointUnitRemoveResponseToJSON(value?: CreateVaultMarketJointUnitRemoveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
    'vaultItemIds': value.vaultItemIds,
  };
}

