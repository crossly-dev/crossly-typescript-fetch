import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryKitResponseDataComponents,
  GetInventoryKitResponseDataComponentsFromJSON,
  GetInventoryKitResponseDataComponentsFromJSONTyped,
  GetInventoryKitResponseDataComponentsToJSON,
} from './GetInventoryKitResponseDataComponents.ts';

export interface GetInventoryKitResponseData {
  inventoryItemId: string;
  isKit: boolean;
  /**
   * Complete kits the components can make now: what every channel the kit is listed on advertises.
   */
  available: number;
  components: Array<GetInventoryKitResponseDataComponents>;
}

export function GetInventoryKitResponseDataFromJSON(json: any): GetInventoryKitResponseData {
  return GetInventoryKitResponseDataFromJSONTyped(json, false);
}

export function GetInventoryKitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryKitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'isKit': json['isKit'],
    'available': json['available'],
    'components': ((json['components'] as Array<any>).map(GetInventoryKitResponseDataComponentsFromJSON)),
  };
}

export function GetInventoryKitResponseDataToJSON(value?: GetInventoryKitResponseData | null): any {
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
    'components': ((value.components as Array<any>).map(GetInventoryKitResponseDataComponentsToJSON)),
  };
}

