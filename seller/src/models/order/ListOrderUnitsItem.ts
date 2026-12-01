import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryUnitsItemIdentifiers,
  ListInventoryUnitsItemIdentifiersFromJSON,
  ListInventoryUnitsItemIdentifiersFromJSONTyped,
  ListInventoryUnitsItemIdentifiersToJSON,
} from '../inventory/ListInventoryUnitsItemIdentifiers.ts';

export interface ListOrderUnitsItem {
  unitId: string;
  identifiers: Array<ListInventoryUnitsItemIdentifiers>;
}

export function ListOrderUnitsItemFromJSON(json: any): ListOrderUnitsItem {
  return ListOrderUnitsItemFromJSONTyped(json, false);
}

export function ListOrderUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderUnitsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'identifiers': ((json['identifiers'] as Array<any>).map(ListInventoryUnitsItemIdentifiersFromJSON)),
  };
}

export function ListOrderUnitsItemToJSON(value?: ListOrderUnitsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'identifiers': ((value.identifiers as Array<any>).map(ListInventoryUnitsItemIdentifiersToJSON)),
  };
}

