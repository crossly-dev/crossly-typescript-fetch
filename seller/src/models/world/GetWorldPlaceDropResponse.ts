import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceDropResponseData,
  GetWorldPlaceDropResponseDataFromJSON,
  GetWorldPlaceDropResponseDataFromJSONTyped,
  GetWorldPlaceDropResponseDataToJSON,
} from './GetWorldPlaceDropResponseData.ts';

export interface GetWorldPlaceDropResponse {
  data: GetWorldPlaceDropResponseData;
}

export function GetWorldPlaceDropResponseFromJSON(json: any): GetWorldPlaceDropResponse {
  return GetWorldPlaceDropResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlaceDropResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceDropResponseToJSON(value?: GetWorldPlaceDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceDropResponseDataToJSON(value.data),
  };
}

