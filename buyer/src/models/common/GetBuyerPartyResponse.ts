import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPartiesItem,
  ListBuyerPartiesItemFromJSON,
  ListBuyerPartiesItemFromJSONTyped,
  ListBuyerPartiesItemToJSON,
} from './ListBuyerPartiesItem.ts';

export interface GetBuyerPartyResponse {
  data: ListBuyerPartiesItem;
}

export function GetBuyerPartyResponseFromJSON(json: any): GetBuyerPartyResponse {
  return GetBuyerPartyResponseFromJSONTyped(json, false);
}

export function GetBuyerPartyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPartyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBuyerPartiesItemFromJSON(json['data']),
  };
}

export function GetBuyerPartyResponseToJSON(value?: GetBuyerPartyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBuyerPartiesItemToJSON(value.data),
  };
}

