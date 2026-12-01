import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffPostingsItem,
  ListWorldStaffPostingsItemFromJSON,
  ListWorldStaffPostingsItemFromJSONTyped,
  ListWorldStaffPostingsItemToJSON,
} from './ListWorldStaffPostingsItem.ts';

export interface GetWorldStaffPostingResponse {
  data: ListWorldStaffPostingsItem;
}

export function GetWorldStaffPostingResponseFromJSON(json: any): GetWorldStaffPostingResponse {
  return GetWorldStaffPostingResponseFromJSONTyped(json, false);
}

export function GetWorldStaffPostingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffPostingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldStaffPostingsItemFromJSON(json['data']),
  };
}

export function GetWorldStaffPostingResponseToJSON(value?: GetWorldStaffPostingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldStaffPostingsItemToJSON(value.data),
  };
}

