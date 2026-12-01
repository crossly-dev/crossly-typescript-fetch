import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppClientVersionsItem,
  ListDeveloperAppClientVersionsItemFromJSON,
  ListDeveloperAppClientVersionsItemFromJSONTyped,
  ListDeveloperAppClientVersionsItemToJSON,
} from './ListDeveloperAppClientVersionsItem.ts';

export interface GetDeveloperAppClientVersionResponse {
  data: ListDeveloperAppClientVersionsItem;
}

export function GetDeveloperAppClientVersionResponseFromJSON(json: any): GetDeveloperAppClientVersionResponse {
  return GetDeveloperAppClientVersionResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppClientVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppClientVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDeveloperAppClientVersionsItemFromJSON(json['data']),
  };
}

export function GetDeveloperAppClientVersionResponseToJSON(value?: GetDeveloperAppClientVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDeveloperAppClientVersionsItemToJSON(value.data),
  };
}

