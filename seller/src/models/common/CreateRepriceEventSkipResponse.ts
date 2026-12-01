import { exists, mapValues } from '../../runtime.ts';
import {
  ListRepriceEventsItem,
  ListRepriceEventsItemFromJSON,
  ListRepriceEventsItemFromJSONTyped,
  ListRepriceEventsItemToJSON,
} from './ListRepriceEventsItem.ts';

export interface CreateRepriceEventSkipResponse {
  data: ListRepriceEventsItem;
}

export function CreateRepriceEventSkipResponseFromJSON(json: any): CreateRepriceEventSkipResponse {
  return CreateRepriceEventSkipResponseFromJSONTyped(json, false);
}

export function CreateRepriceEventSkipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepriceEventSkipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListRepriceEventsItemFromJSON(json['data']),
  };
}

export function CreateRepriceEventSkipResponseToJSON(value?: CreateRepriceEventSkipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListRepriceEventsItemToJSON(value.data),
  };
}

