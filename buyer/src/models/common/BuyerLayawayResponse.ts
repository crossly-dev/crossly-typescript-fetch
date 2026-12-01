import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLayawaysItem,
  ListBuyerLayawaysItemFromJSON,
  ListBuyerLayawaysItemFromJSONTyped,
  ListBuyerLayawaysItemToJSON,
} from './ListBuyerLayawaysItem.ts';

export interface BuyerLayawayResponse {
  data: ListBuyerLayawaysItem;
}

export function BuyerLayawayResponseFromJSON(json: any): BuyerLayawayResponse {
  return BuyerLayawayResponseFromJSONTyped(json, false);
}

export function BuyerLayawayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerLayawayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBuyerLayawaysItemFromJSON(json['data']),
  };
}

export function BuyerLayawayResponseToJSON(value?: BuyerLayawayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBuyerLayawaysItemToJSON(value.data),
  };
}

