import { exists, mapValues } from '../../runtime.ts';
import {
  GetSetupStoreResponseData,
  GetSetupStoreResponseDataFromJSON,
  GetSetupStoreResponseDataFromJSONTyped,
  GetSetupStoreResponseDataToJSON,
} from './GetSetupStoreResponseData.ts';

export interface GetSetupStoreResponse {
  data: GetSetupStoreResponseData;
}

export function GetSetupStoreResponseFromJSON(json: any): GetSetupStoreResponse {
  return GetSetupStoreResponseFromJSONTyped(json, false);
}

export function GetSetupStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSetupStoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSetupStoreResponseDataFromJSON(json['data']),
  };
}

export function GetSetupStoreResponseToJSON(value?: GetSetupStoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSetupStoreResponseDataToJSON(value.data),
  };
}

