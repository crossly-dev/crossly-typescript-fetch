import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceResponseData,
  GetWorldExperienceResponseDataFromJSON,
  GetWorldExperienceResponseDataFromJSONTyped,
  GetWorldExperienceResponseDataToJSON,
} from './GetWorldExperienceResponseData.ts';

export interface GetWorldExperienceResponse {
  data: GetWorldExperienceResponseData;
}

export function GetWorldExperienceResponseFromJSON(json: any): GetWorldExperienceResponse {
  return GetWorldExperienceResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceResponseToJSON(value?: GetWorldExperienceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceResponseDataToJSON(value.data),
  };
}

