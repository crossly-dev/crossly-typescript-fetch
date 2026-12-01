import { exists, mapValues } from '../../runtime.ts';
import {
  ListNeighbourhoodsItem,
  ListNeighbourhoodsItemFromJSON,
  ListNeighbourhoodsItemFromJSONTyped,
  ListNeighbourhoodsItemToJSON,
} from './ListNeighbourhoodsItem.ts';

export interface GetNeighbourhoodResponse {
  data: ListNeighbourhoodsItem;
}

export function GetNeighbourhoodResponseFromJSON(json: any): GetNeighbourhoodResponse {
  return GetNeighbourhoodResponseFromJSONTyped(json, false);
}

export function GetNeighbourhoodResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNeighbourhoodResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListNeighbourhoodsItemFromJSON(json['data']),
  };
}

export function GetNeighbourhoodResponseToJSON(value?: GetNeighbourhoodResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListNeighbourhoodsItemToJSON(value.data),
  };
}

