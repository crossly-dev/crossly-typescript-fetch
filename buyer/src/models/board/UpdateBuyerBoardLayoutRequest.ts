import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerBoardLayoutRequestItems,
  UpdateBuyerBoardLayoutRequestItemsFromJSON,
  UpdateBuyerBoardLayoutRequestItemsFromJSONTyped,
  UpdateBuyerBoardLayoutRequestItemsToJSON,
} from './UpdateBuyerBoardLayoutRequestItems.ts';

export interface UpdateBuyerBoardLayoutRequest {
  items: Array<UpdateBuyerBoardLayoutRequestItems>;
}

export function UpdateBuyerBoardLayoutRequestFromJSON(json: any): UpdateBuyerBoardLayoutRequest {
  return UpdateBuyerBoardLayoutRequestFromJSONTyped(json, false);
}

export function UpdateBuyerBoardLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardLayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(UpdateBuyerBoardLayoutRequestItemsFromJSON)),
  };
}

export function UpdateBuyerBoardLayoutRequestToJSON(value?: UpdateBuyerBoardLayoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(UpdateBuyerBoardLayoutRequestItemsToJSON)),
  };
}

