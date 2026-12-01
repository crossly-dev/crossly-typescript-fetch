import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryUnitsItemIdentifiers,
  ListInventoryUnitsItemIdentifiersFromJSON,
  ListInventoryUnitsItemIdentifiersFromJSONTyped,
  ListInventoryUnitsItemIdentifiersToJSON,
} from './ListInventoryUnitsItemIdentifiers.ts';

export interface ListInventoryUnitsItem {
  id: string;
  status: string;
  orderId?: string | null;
  soldAt?: Date | null;
  notes?: string | null;
  createdAt: Date;
  identifiers: Array<ListInventoryUnitsItemIdentifiers>;
}

export function ListInventoryUnitsItemFromJSON(json: any): ListInventoryUnitsItem {
  return ListInventoryUnitsItemFromJSONTyped(json, false);
}

export function ListInventoryUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryUnitsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'createdAt': (new Date(json['createdAt'])),
    'identifiers': ((json['identifiers'] as Array<any>).map(ListInventoryUnitsItemIdentifiersFromJSON)),
  };
}

export function ListInventoryUnitsItemToJSON(value?: ListInventoryUnitsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'orderId': value.orderId,
    'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
    'notes': value.notes,
    'createdAt': (value.createdAt.toISOString()),
    'identifiers': ((value.identifiers as Array<any>).map(ListInventoryUnitsItemIdentifiersToJSON)),
  };
}

