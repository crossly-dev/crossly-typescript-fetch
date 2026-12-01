import { exists, mapValues } from '../../runtime.ts';
import {
  ListPassportsItem,
  ListPassportsItemFromJSON,
  ListPassportsItemFromJSONTyped,
  ListPassportsItemToJSON,
} from './ListPassportsItem.ts';

export interface UpdatePassportResponse {
  data: ListPassportsItem;
}

export function UpdatePassportResponseFromJSON(json: any): UpdatePassportResponse {
  return UpdatePassportResponseFromJSONTyped(json, false);
}

export function UpdatePassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListPassportsItemFromJSON(json['data']),
  };
}

export function UpdatePassportResponseToJSON(value?: UpdatePassportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListPassportsItemToJSON(value.data),
  };
}

