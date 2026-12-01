import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryHoldsItem,
  ListInventoryHoldsItemFromJSON,
  ListInventoryHoldsItemFromJSONTyped,
  ListInventoryHoldsItemToJSON,
} from './ListInventoryHoldsItem.ts';

export interface CreateInventoryHoldReleaseResponse {
  data: ListInventoryHoldsItem;
}

export function CreateInventoryHoldReleaseResponseFromJSON(json: any): CreateInventoryHoldReleaseResponse {
  return CreateInventoryHoldReleaseResponseFromJSONTyped(json, false);
}

export function CreateInventoryHoldReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryHoldReleaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListInventoryHoldsItemFromJSON(json['data']),
  };
}

export function CreateInventoryHoldReleaseResponseToJSON(value?: CreateInventoryHoldReleaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListInventoryHoldsItemToJSON(value.data),
  };
}

