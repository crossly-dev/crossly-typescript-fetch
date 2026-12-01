import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSupplySendInRequestItems {
  inventoryItemId: string;
  declaredValueCents?: number | null;
}

export function CreateVaultMarketSupplySendInRequestItemsFromJSON(json: any): CreateVaultMarketSupplySendInRequestItems {
  return CreateVaultMarketSupplySendInRequestItemsFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendInRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
  };
}

export function CreateVaultMarketSupplySendInRequestItemsToJSON(value?: CreateVaultMarketSupplySendInRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'declaredValueCents': value.declaredValueCents,
  };
}

