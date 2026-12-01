import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceShowcaseResponseData,
  GetWorldExperienceShowcaseResponseDataFromJSON,
  GetWorldExperienceShowcaseResponseDataFromJSONTyped,
  GetWorldExperienceShowcaseResponseDataToJSON,
} from './GetWorldExperienceShowcaseResponseData.ts';

export interface GetWorldExperienceShowcaseResponse {
  data: GetWorldExperienceShowcaseResponseData;
}

export function GetWorldExperienceShowcaseResponseFromJSON(json: any): GetWorldExperienceShowcaseResponse {
  return GetWorldExperienceShowcaseResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceShowcaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceShowcaseResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceShowcaseResponseToJSON(value?: GetWorldExperienceShowcaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceShowcaseResponseDataToJSON(value.data),
  };
}

