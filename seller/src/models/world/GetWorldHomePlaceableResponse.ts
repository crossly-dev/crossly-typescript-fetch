import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHomePlaceableResponseData,
  GetWorldHomePlaceableResponseDataFromJSON,
  GetWorldHomePlaceableResponseDataFromJSONTyped,
  GetWorldHomePlaceableResponseDataToJSON,
} from './GetWorldHomePlaceableResponseData.ts';

export interface GetWorldHomePlaceableResponse {
  data: GetWorldHomePlaceableResponseData;
}

export function GetWorldHomePlaceableResponseFromJSON(json: any): GetWorldHomePlaceableResponse {
  return GetWorldHomePlaceableResponseFromJSONTyped(json, false);
}

export function GetWorldHomePlaceableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldHomePlaceableResponseDataFromJSON(json['data']),
  };
}

export function GetWorldHomePlaceableResponseToJSON(value?: GetWorldHomePlaceableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldHomePlaceableResponseDataToJSON(value.data),
  };
}

