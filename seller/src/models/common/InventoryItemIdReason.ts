import { exists, mapValues } from '../../runtime.ts';
export interface InventoryItemIdReason {
  inventoryItemId: string;
  reason: string;
}

export function InventoryItemIdReasonFromJSON(json: any): InventoryItemIdReason {
  return InventoryItemIdReasonFromJSONTyped(json, false);
}

export function InventoryItemIdReasonFromJSONTyped(json: any, ignoreDiscriminator: boolean): InventoryItemIdReason {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'reason': json['reason'],
  };
}

export function InventoryItemIdReasonToJSON(value?: InventoryItemIdReason | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'reason': value.reason,
  };
}

