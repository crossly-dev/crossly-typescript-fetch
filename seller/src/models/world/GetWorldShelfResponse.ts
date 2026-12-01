import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldShelfResponseData,
  GetWorldShelfResponseDataFromJSON,
  GetWorldShelfResponseDataFromJSONTyped,
  GetWorldShelfResponseDataToJSON,
} from './GetWorldShelfResponseData.ts';

export interface GetWorldShelfResponse {
  data?: GetWorldShelfResponseData | null;
}

export function GetWorldShelfResponseFromJSON(json: any): GetWorldShelfResponse {
  return GetWorldShelfResponseFromJSONTyped(json, false);
}

export function GetWorldShelfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldShelfResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetWorldShelfResponseDataFromJSON(json['data']),
  };
}

export function GetWorldShelfResponseToJSON(value?: GetWorldShelfResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldShelfResponseDataToJSON(value.data),
  };
}

