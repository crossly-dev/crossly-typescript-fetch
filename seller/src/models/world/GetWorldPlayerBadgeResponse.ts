import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlayerBadgeResponseData,
  GetWorldPlayerBadgeResponseDataFromJSON,
  GetWorldPlayerBadgeResponseDataFromJSONTyped,
  GetWorldPlayerBadgeResponseDataToJSON,
} from './GetWorldPlayerBadgeResponseData.ts';

export interface GetWorldPlayerBadgeResponse {
  data: GetWorldPlayerBadgeResponseData;
}

export function GetWorldPlayerBadgeResponseFromJSON(json: any): GetWorldPlayerBadgeResponse {
  return GetWorldPlayerBadgeResponseFromJSONTyped(json, false);
}

export function GetWorldPlayerBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlayerBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlayerBadgeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlayerBadgeResponseToJSON(value?: GetWorldPlayerBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlayerBadgeResponseDataToJSON(value.data),
  };
}

