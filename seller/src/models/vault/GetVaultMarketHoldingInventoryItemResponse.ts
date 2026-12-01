import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHoldingInventoryItemResponse {
  inventoryItemId?: string | null;
}

export function GetVaultMarketHoldingInventoryItemResponseFromJSON(json: any): GetVaultMarketHoldingInventoryItemResponse {
  return GetVaultMarketHoldingInventoryItemResponseFromJSONTyped(json, false);
}

export function GetVaultMarketHoldingInventoryItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHoldingInventoryItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
  };
}

export function GetVaultMarketHoldingInventoryItemResponseToJSON(value?: GetVaultMarketHoldingInventoryItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
  };
}

