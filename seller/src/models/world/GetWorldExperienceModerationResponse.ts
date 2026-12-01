import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationResponseData,
  GetWorldExperienceModerationResponseDataFromJSON,
  GetWorldExperienceModerationResponseDataFromJSONTyped,
  GetWorldExperienceModerationResponseDataToJSON,
} from './GetWorldExperienceModerationResponseData.ts';

export interface GetWorldExperienceModerationResponse {
  data: GetWorldExperienceModerationResponseData;
}

export function GetWorldExperienceModerationResponseFromJSON(json: any): GetWorldExperienceModerationResponse {
  return GetWorldExperienceModerationResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceModerationResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceModerationResponseToJSON(value?: GetWorldExperienceModerationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceModerationResponseDataToJSON(value.data),
  };
}

