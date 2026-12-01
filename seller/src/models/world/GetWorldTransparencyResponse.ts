import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTransparencyResponseData,
  GetWorldTransparencyResponseDataFromJSON,
  GetWorldTransparencyResponseDataFromJSONTyped,
  GetWorldTransparencyResponseDataToJSON,
} from './GetWorldTransparencyResponseData.ts';

export interface GetWorldTransparencyResponse {
  data: GetWorldTransparencyResponseData;
}

export function GetWorldTransparencyResponseFromJSON(json: any): GetWorldTransparencyResponse {
  return GetWorldTransparencyResponseFromJSONTyped(json, false);
}

export function GetWorldTransparencyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldTransparencyResponseDataFromJSON(json['data']),
  };
}

export function GetWorldTransparencyResponseToJSON(value?: GetWorldTransparencyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldTransparencyResponseDataToJSON(value.data),
  };
}

