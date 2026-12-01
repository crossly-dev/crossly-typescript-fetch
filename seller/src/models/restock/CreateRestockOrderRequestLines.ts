import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderRequestLinesNewItem,
  CreateRestockOrderRequestLinesNewItemFromJSON,
  CreateRestockOrderRequestLinesNewItemFromJSONTyped,
  CreateRestockOrderRequestLinesNewItemToJSON,
} from './CreateRestockOrderRequestLinesNewItem.ts';

export interface CreateRestockOrderRequestLines {
  qty: number;
  unitCostCents: number;
  /**
   * An existing item to restock.
   */
  inventoryItemId?: string;
  newItem?: CreateRestockOrderRequestLinesNewItem;
}

export function CreateRestockOrderRequestLinesFromJSON(json: any): CreateRestockOrderRequestLines {
  return CreateRestockOrderRequestLinesFromJSONTyped(json, false);
}

export function CreateRestockOrderRequestLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderRequestLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'qty': json['qty'],
    'unitCostCents': json['unitCostCents'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'newItem': !exists(json, 'newItem') ? undefined : CreateRestockOrderRequestLinesNewItemFromJSON(json['newItem']),
  };
}

export function CreateRestockOrderRequestLinesToJSON(value?: CreateRestockOrderRequestLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'qty': value.qty,
    'unitCostCents': value.unitCostCents,
    'inventoryItemId': value.inventoryItemId,
    'newItem': CreateRestockOrderRequestLinesNewItemToJSON(value.newItem),
  };
}

