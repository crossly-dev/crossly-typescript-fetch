import { exists, mapValues } from '../../runtime.ts';
import {
  SearchInventoryUnitsItemIdentifiers,
  SearchInventoryUnitsItemIdentifiersFromJSON,
  SearchInventoryUnitsItemIdentifiersFromJSONTyped,
  SearchInventoryUnitsItemIdentifiersToJSON,
} from './SearchInventoryUnitsItemIdentifiers.ts';

export interface SearchInventoryUnitsItem {
  id: string;
  status: string;
  inventoryItemId: string;
  itemTitle: string;
  itemSku?: string | null;
  /**
   * The structured location; null when none is picked (`storageBin` may still hold free text).
   */
  locationId?: string | null;
  locationCode?: string | null;
  locationName?: string | null;
  storageBin?: string | null;
  orderId?: string | null;
  soldAt?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  identifiers: Array<SearchInventoryUnitsItemIdentifiers>;
}

export function SearchInventoryUnitsItemFromJSON(json: any): SearchInventoryUnitsItem {
  return SearchInventoryUnitsItemFromJSONTyped(json, false);
}

export function SearchInventoryUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): SearchInventoryUnitsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'inventoryItemId': json['inventoryItemId'],
    'itemTitle': json['itemTitle'],
    'itemSku': !exists(json, 'itemSku') ? undefined : json['itemSku'],
    'locationId': !exists(json, 'locationId') ? undefined : json['locationId'],
    'locationCode': !exists(json, 'locationCode') ? undefined : json['locationCode'],
    'locationName': !exists(json, 'locationName') ? undefined : json['locationName'],
    'storageBin': !exists(json, 'storageBin') ? undefined : json['storageBin'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'identifiers': ((json['identifiers'] as Array<any>).map(SearchInventoryUnitsItemIdentifiersFromJSON)),
  };
}

export function SearchInventoryUnitsItemToJSON(value?: SearchInventoryUnitsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'inventoryItemId': value.inventoryItemId,
    'itemTitle': value.itemTitle,
    'itemSku': value.itemSku,
    'locationId': value.locationId,
    'locationCode': value.locationCode,
    'locationName': value.locationName,
    'storageBin': value.storageBin,
    'orderId': value.orderId,
    'soldAt': value.soldAt,
    'notes': value.notes,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'identifiers': ((value.identifiers as Array<any>).map(SearchInventoryUnitsItemIdentifiersToJSON)),
  };
}

