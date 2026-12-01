import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPacksItem,
  ListBuyerPacksItemFromJSON,
  ListBuyerPacksItemFromJSONTyped,
  ListBuyerPacksItemToJSON,
} from './ListBuyerPacksItem.ts';

export interface GetBuyerPackResponse {
  data: ListBuyerPacksItem;
}

export function GetBuyerPackResponseFromJSON(json: any): GetBuyerPackResponse {
  return GetBuyerPackResponseFromJSONTyped(json, false);
}

export function GetBuyerPackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBuyerPacksItemFromJSON(json['data']),
  };
}

export function GetBuyerPackResponseToJSON(value?: GetBuyerPackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBuyerPacksItemToJSON(value.data),
  };
}

