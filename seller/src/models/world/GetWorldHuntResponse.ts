import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHuntResponseData,
  GetWorldHuntResponseDataFromJSON,
  GetWorldHuntResponseDataFromJSONTyped,
  GetWorldHuntResponseDataToJSON,
} from './GetWorldHuntResponseData.ts';

export interface GetWorldHuntResponse {
  data: GetWorldHuntResponseData;
}

export function GetWorldHuntResponseFromJSON(json: any): GetWorldHuntResponse {
  return GetWorldHuntResponseFromJSONTyped(json, false);
}

export function GetWorldHuntResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldHuntResponseDataFromJSON(json['data']),
  };
}

export function GetWorldHuntResponseToJSON(value?: GetWorldHuntResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldHuntResponseDataToJSON(value.data),
  };
}

