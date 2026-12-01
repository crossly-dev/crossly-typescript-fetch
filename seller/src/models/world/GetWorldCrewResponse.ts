import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCrewResponseData,
  GetWorldCrewResponseDataFromJSON,
  GetWorldCrewResponseDataFromJSONTyped,
  GetWorldCrewResponseDataToJSON,
} from './GetWorldCrewResponseData.ts';

export interface GetWorldCrewResponse {
  data: GetWorldCrewResponseData;
}

export function GetWorldCrewResponseFromJSON(json: any): GetWorldCrewResponse {
  return GetWorldCrewResponseFromJSONTyped(json, false);
}

export function GetWorldCrewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCrewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldCrewResponseDataFromJSON(json['data']),
  };
}

export function GetWorldCrewResponseToJSON(value?: GetWorldCrewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldCrewResponseDataToJSON(value.data),
  };
}

