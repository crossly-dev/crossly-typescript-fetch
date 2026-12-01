import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmHandleResponseData,
  GetCosmHandleResponseDataFromJSON,
  GetCosmHandleResponseDataFromJSONTyped,
  GetCosmHandleResponseDataToJSON,
} from './GetCosmHandleResponseData.ts';

export interface GetCosmHandleResponse {
  data: GetCosmHandleResponseData;
}

export function GetCosmHandleResponseFromJSON(json: any): GetCosmHandleResponse {
  return GetCosmHandleResponseFromJSONTyped(json, false);
}

export function GetCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmHandleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmHandleResponseDataFromJSON(json['data']),
  };
}

export function GetCosmHandleResponseToJSON(value?: GetCosmHandleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmHandleResponseDataToJSON(value.data),
  };
}

