import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldMatureResponseData,
  GetWorldMatureResponseDataFromJSON,
  GetWorldMatureResponseDataFromJSONTyped,
  GetWorldMatureResponseDataToJSON,
} from './GetWorldMatureResponseData.ts';

export interface GetWorldMatureResponse {
  data: GetWorldMatureResponseData;
}

export function GetWorldMatureResponseFromJSON(json: any): GetWorldMatureResponse {
  return GetWorldMatureResponseFromJSONTyped(json, false);
}

export function GetWorldMatureResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldMatureResponseDataFromJSON(json['data']),
  };
}

export function GetWorldMatureResponseToJSON(value?: GetWorldMatureResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldMatureResponseDataToJSON(value.data),
  };
}

