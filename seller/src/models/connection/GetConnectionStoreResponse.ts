import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionStoreResponseData,
  GetConnectionStoreResponseDataFromJSON,
  GetConnectionStoreResponseDataFromJSONTyped,
  GetConnectionStoreResponseDataToJSON,
} from './GetConnectionStoreResponseData.ts';

export interface GetConnectionStoreResponse {
  data: GetConnectionStoreResponseData;
}

export function GetConnectionStoreResponseFromJSON(json: any): GetConnectionStoreResponse {
  return GetConnectionStoreResponseFromJSONTyped(json, false);
}

export function GetConnectionStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetConnectionStoreResponseDataFromJSON(json['data']),
  };
}

export function GetConnectionStoreResponseToJSON(value?: GetConnectionStoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetConnectionStoreResponseDataToJSON(value.data),
  };
}

