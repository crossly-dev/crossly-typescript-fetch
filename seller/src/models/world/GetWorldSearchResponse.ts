import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSearchResponseData,
  GetWorldSearchResponseDataFromJSON,
  GetWorldSearchResponseDataFromJSONTyped,
  GetWorldSearchResponseDataToJSON,
} from './GetWorldSearchResponseData.ts';

export interface GetWorldSearchResponse {
  data: GetWorldSearchResponseData;
}

export function GetWorldSearchResponseFromJSON(json: any): GetWorldSearchResponse {
  return GetWorldSearchResponseFromJSONTyped(json, false);
}

export function GetWorldSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldSearchResponseDataFromJSON(json['data']),
  };
}

export function GetWorldSearchResponseToJSON(value?: GetWorldSearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldSearchResponseDataToJSON(value.data),
  };
}

