import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceMemoryMapResponseData,
  UpdateWorldExperienceMemoryMapResponseDataFromJSON,
  UpdateWorldExperienceMemoryMapResponseDataFromJSONTyped,
  UpdateWorldExperienceMemoryMapResponseDataToJSON,
} from './UpdateWorldExperienceMemoryMapResponseData.ts';

export interface UpdateWorldExperienceMemoryMapResponse {
  data: UpdateWorldExperienceMemoryMapResponseData;
}

export function UpdateWorldExperienceMemoryMapResponseFromJSON(json: any): UpdateWorldExperienceMemoryMapResponse {
  return UpdateWorldExperienceMemoryMapResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceMemoryMapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMemoryMapResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceMemoryMapResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceMemoryMapResponseToJSON(value?: UpdateWorldExperienceMemoryMapResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceMemoryMapResponseDataToJSON(value.data),
  };
}

