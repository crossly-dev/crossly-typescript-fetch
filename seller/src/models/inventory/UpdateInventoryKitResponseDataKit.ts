import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInventoryKitResponseDataKit {
  inventoryItemId: string;
  isKit: boolean;
  /**
   * Complete kits the components can make now: what every channel the kit is listed on advertises.
   */
  available: number;
  components: Array<{ [key: string]: any; }>;
}

export function UpdateInventoryKitResponseDataKitFromJSON(json: any): UpdateInventoryKitResponseDataKit {
  return UpdateInventoryKitResponseDataKitFromJSONTyped(json, false);
}

export function UpdateInventoryKitResponseDataKitFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitResponseDataKit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'isKit': json['isKit'],
    'available': json['available'],
    'components': json['components'],
  };
}

export function UpdateInventoryKitResponseDataKitToJSON(value?: UpdateInventoryKitResponseDataKit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'isKit': value.isKit,
    'available': value.available,
    'components': value.components,
  };
}

