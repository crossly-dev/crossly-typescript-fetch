import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceBadgeResponseData,
  GetWorldExperienceBadgeResponseDataFromJSON,
  GetWorldExperienceBadgeResponseDataFromJSONTyped,
  GetWorldExperienceBadgeResponseDataToJSON,
} from './GetWorldExperienceBadgeResponseData.ts';

export interface GetWorldExperienceBadgeResponse {
  data: GetWorldExperienceBadgeResponseData;
}

export function GetWorldExperienceBadgeResponseFromJSON(json: any): GetWorldExperienceBadgeResponse {
  return GetWorldExperienceBadgeResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceBadgeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceBadgeResponseToJSON(value?: GetWorldExperienceBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceBadgeResponseDataToJSON(value.data),
  };
}

