import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldDiscoverRowResponseData,
  GetWorldDiscoverRowResponseDataFromJSON,
  GetWorldDiscoverRowResponseDataFromJSONTyped,
  GetWorldDiscoverRowResponseDataToJSON,
} from './GetWorldDiscoverRowResponseData.ts';

export interface GetWorldDiscoverRowResponse {
  data: GetWorldDiscoverRowResponseData;
}

export function GetWorldDiscoverRowResponseFromJSON(json: any): GetWorldDiscoverRowResponse {
  return GetWorldDiscoverRowResponseFromJSONTyped(json, false);
}

export function GetWorldDiscoverRowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDiscoverRowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldDiscoverRowResponseDataFromJSON(json['data']),
  };
}

export function GetWorldDiscoverRowResponseToJSON(value?: GetWorldDiscoverRowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldDiscoverRowResponseDataToJSON(value.data),
  };
}

