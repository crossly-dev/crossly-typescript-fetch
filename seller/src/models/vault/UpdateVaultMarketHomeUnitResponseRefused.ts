import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketHomeUnitResponseRefused {
  vaultItemId: string;
  reason: string;
}

export function UpdateVaultMarketHomeUnitResponseRefusedFromJSON(json: any): UpdateVaultMarketHomeUnitResponseRefused {
  return UpdateVaultMarketHomeUnitResponseRefusedFromJSONTyped(json, false);
}

export function UpdateVaultMarketHomeUnitResponseRefusedFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketHomeUnitResponseRefused {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'reason': json['reason'],
  };
}

export function UpdateVaultMarketHomeUnitResponseRefusedToJSON(value?: UpdateVaultMarketHomeUnitResponseRefused | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'reason': value.reason,
  };
}

