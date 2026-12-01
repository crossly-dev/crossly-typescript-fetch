import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSupplySendRequestItems {
  inventoryItemId: string;
  condition?: CreateVaultMarketSupplySendRequestItemsConditionEnum;
  gradeKey?: string | null;
}

export enum CreateVaultMarketSupplySendRequestItemsConditionEnum {
  Ds = 'DS',
  Vnds = 'VNDS',
  Used = 'Used'
}

export function CreateVaultMarketSupplySendRequestItemsFromJSON(json: any): CreateVaultMarketSupplySendRequestItems {
  return CreateVaultMarketSupplySendRequestItemsFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function CreateVaultMarketSupplySendRequestItemsToJSON(value?: CreateVaultMarketSupplySendRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
  };
}

