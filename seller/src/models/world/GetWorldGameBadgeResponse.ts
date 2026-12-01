import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameBadgeResponseData,
  GetWorldGameBadgeResponseDataFromJSON,
  GetWorldGameBadgeResponseDataFromJSONTyped,
  GetWorldGameBadgeResponseDataToJSON,
} from './GetWorldGameBadgeResponseData.ts';

export interface GetWorldGameBadgeResponse {
  data: GetWorldGameBadgeResponseData;
}

export function GetWorldGameBadgeResponseFromJSON(json: any): GetWorldGameBadgeResponse {
  return GetWorldGameBadgeResponseFromJSONTyped(json, false);
}

export function GetWorldGameBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameBadgeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameBadgeResponseToJSON(value?: GetWorldGameBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameBadgeResponseDataToJSON(value.data),
  };
}

