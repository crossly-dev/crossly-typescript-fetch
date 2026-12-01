import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceTeamResponseData,
  GetWorldExperienceTeamResponseDataFromJSON,
  GetWorldExperienceTeamResponseDataFromJSONTyped,
  GetWorldExperienceTeamResponseDataToJSON,
} from './GetWorldExperienceTeamResponseData.ts';

export interface GetWorldExperienceTeamResponse {
  data: GetWorldExperienceTeamResponseData;
}

export function GetWorldExperienceTeamResponseFromJSON(json: any): GetWorldExperienceTeamResponse {
  return GetWorldExperienceTeamResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceTeamResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceTeamResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceTeamResponseToJSON(value?: GetWorldExperienceTeamResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceTeamResponseDataToJSON(value.data),
  };
}

