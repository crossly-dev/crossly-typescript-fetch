import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceBansItem,
  ListWorldExperienceBansItemFromJSON,
  ListWorldExperienceBansItemFromJSONTyped,
  ListWorldExperienceBansItemToJSON,
} from './ListWorldExperienceBansItem.ts';

export interface GetWorldExperienceBanResponse {
  data: ListWorldExperienceBansItem;
}

export function GetWorldExperienceBanResponseFromJSON(json: any): GetWorldExperienceBanResponse {
  return GetWorldExperienceBanResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceBansItemFromJSON(json['data']),
  };
}

export function GetWorldExperienceBanResponseToJSON(value?: GetWorldExperienceBanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceBansItemToJSON(value.data),
  };
}

