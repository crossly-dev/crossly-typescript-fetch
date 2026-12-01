import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceMaturityResponseData,
  GetWorldExperienceMaturityResponseDataFromJSON,
  GetWorldExperienceMaturityResponseDataFromJSONTyped,
  GetWorldExperienceMaturityResponseDataToJSON,
} from './GetWorldExperienceMaturityResponseData.ts';

export interface GetWorldExperienceMaturityResponse {
  data: GetWorldExperienceMaturityResponseData;
}

export function GetWorldExperienceMaturityResponseFromJSON(json: any): GetWorldExperienceMaturityResponse {
  return GetWorldExperienceMaturityResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceMaturityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceMaturityResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceMaturityResponseToJSON(value?: GetWorldExperienceMaturityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceMaturityResponseDataToJSON(value.data),
  };
}

