import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldChestResponseData,
  GetWorldChestResponseDataFromJSON,
  GetWorldChestResponseDataFromJSONTyped,
  GetWorldChestResponseDataToJSON,
} from './GetWorldChestResponseData.ts';

export interface GetWorldChestResponse {
  data: GetWorldChestResponseData;
}

export function GetWorldChestResponseFromJSON(json: any): GetWorldChestResponse {
  return GetWorldChestResponseFromJSONTyped(json, false);
}

export function GetWorldChestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldChestResponseDataFromJSON(json['data']),
  };
}

export function GetWorldChestResponseToJSON(value?: GetWorldChestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldChestResponseDataToJSON(value.data),
  };
}

