import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceShowcaseResponseData,
  UpdateWorldExperienceShowcaseResponseDataFromJSON,
  UpdateWorldExperienceShowcaseResponseDataFromJSONTyped,
  UpdateWorldExperienceShowcaseResponseDataToJSON,
} from './UpdateWorldExperienceShowcaseResponseData.ts';

export interface UpdateWorldExperienceShowcaseResponse {
  data: UpdateWorldExperienceShowcaseResponseData;
}

export function UpdateWorldExperienceShowcaseResponseFromJSON(json: any): UpdateWorldExperienceShowcaseResponse {
  return UpdateWorldExperienceShowcaseResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceShowcaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceShowcaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceShowcaseResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceShowcaseResponseToJSON(value?: UpdateWorldExperienceShowcaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceShowcaseResponseDataToJSON(value.data),
  };
}

