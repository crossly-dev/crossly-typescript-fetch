import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookResponseData,
  GetBookResponseDataFromJSON,
  GetBookResponseDataFromJSONTyped,
  GetBookResponseDataToJSON,
} from './GetBookResponseData.ts';

export interface GetBookResponse {
  data: GetBookResponseData;
}

export function GetBookResponseFromJSON(json: any): GetBookResponse {
  return GetBookResponseFromJSONTyped(json, false);
}

export function GetBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookResponseDataFromJSON(json['data']),
  };
}

export function GetBookResponseToJSON(value?: GetBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookResponseDataToJSON(value.data),
  };
}

