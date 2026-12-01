import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryAdjustResponseDataCascade,
  CreateInventoryAdjustResponseDataCascadeFromJSON,
  CreateInventoryAdjustResponseDataCascadeFromJSONTyped,
  CreateInventoryAdjustResponseDataCascadeToJSON,
} from './CreateInventoryAdjustResponseDataCascade.ts';
import {
  CreateInventoryAdjustResponseDataQuantity,
  CreateInventoryAdjustResponseDataQuantityFromJSON,
  CreateInventoryAdjustResponseDataQuantityFromJSONTyped,
  CreateInventoryAdjustResponseDataQuantityToJSON,
} from './CreateInventoryAdjustResponseDataQuantity.ts';
import {
  ListInventoryAdjustmentsItem,
  ListInventoryAdjustmentsItemFromJSON,
  ListInventoryAdjustmentsItemFromJSONTyped,
  ListInventoryAdjustmentsItemToJSON,
} from './ListInventoryAdjustmentsItem.ts';

export interface CreateInventoryAdjustResponseData {
  adjustment: ListInventoryAdjustmentsItem;
  quantity: CreateInventoryAdjustResponseDataQuantity;
  unitsWrittenOff: number;
  cascade?: CreateInventoryAdjustResponseDataCascade | null;
}

export function CreateInventoryAdjustResponseDataFromJSON(json: any): CreateInventoryAdjustResponseData {
  return CreateInventoryAdjustResponseDataFromJSONTyped(json, false);
}

export function CreateInventoryAdjustResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'adjustment': ListInventoryAdjustmentsItemFromJSON(json['adjustment']),
    'quantity': CreateInventoryAdjustResponseDataQuantityFromJSON(json['quantity']),
    'unitsWrittenOff': json['unitsWrittenOff'],
    'cascade': !exists(json, 'cascade') ? undefined : CreateInventoryAdjustResponseDataCascadeFromJSON(json['cascade']),
  };
}

export function CreateInventoryAdjustResponseDataToJSON(value?: CreateInventoryAdjustResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'adjustment': ListInventoryAdjustmentsItemToJSON(value.adjustment),
    'quantity': CreateInventoryAdjustResponseDataQuantityToJSON(value.quantity),
    'unitsWrittenOff': value.unitsWrittenOff,
    'cascade': CreateInventoryAdjustResponseDataCascadeToJSON(value.cascade),
  };
}

