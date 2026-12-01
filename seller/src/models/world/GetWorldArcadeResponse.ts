import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldArcadeResponseData,
  GetWorldArcadeResponseDataFromJSON,
  GetWorldArcadeResponseDataFromJSONTyped,
  GetWorldArcadeResponseDataToJSON,
} from './GetWorldArcadeResponseData.ts';

export interface GetWorldArcadeResponse {
  data: GetWorldArcadeResponseData;
}

export function GetWorldArcadeResponseFromJSON(json: any): GetWorldArcadeResponse {
  return GetWorldArcadeResponseFromJSONTyped(json, false);
}

export function GetWorldArcadeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldArcadeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldArcadeResponseToJSON(value?: GetWorldArcadeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldArcadeResponseDataToJSON(value.data),
  };
}

