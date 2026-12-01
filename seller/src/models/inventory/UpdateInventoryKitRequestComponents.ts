import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInventoryKitRequestComponents {
  componentItemId: string;
  qty: number;
}

export function UpdateInventoryKitRequestComponentsFromJSON(json: any): UpdateInventoryKitRequestComponents {
  return UpdateInventoryKitRequestComponentsFromJSONTyped(json, false);
}

export function UpdateInventoryKitRequestComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitRequestComponents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'componentItemId': json['componentItemId'],
    'qty': json['qty'],
  };
}

export function UpdateInventoryKitRequestComponentsToJSON(value?: UpdateInventoryKitRequestComponents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'componentItemId': value.componentItemId,
    'qty': value.qty,
  };
}

