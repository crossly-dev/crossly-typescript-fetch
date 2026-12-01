import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameServerResponseData,
  GetWorldGameServerResponseDataFromJSON,
  GetWorldGameServerResponseDataFromJSONTyped,
  GetWorldGameServerResponseDataToJSON,
} from './GetWorldGameServerResponseData.ts';

export interface GetWorldGameServerResponse {
  data: GetWorldGameServerResponseData;
}

export function GetWorldGameServerResponseFromJSON(json: any): GetWorldGameServerResponse {
  return GetWorldGameServerResponseFromJSONTyped(json, false);
}

export function GetWorldGameServerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameServerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameServerResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameServerResponseToJSON(value?: GetWorldGameServerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameServerResponseDataToJSON(value.data),
  };
}

