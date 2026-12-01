import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceHttpSecretResponseData,
  UpdateWorldExperienceHttpSecretResponseDataFromJSON,
  UpdateWorldExperienceHttpSecretResponseDataFromJSONTyped,
  UpdateWorldExperienceHttpSecretResponseDataToJSON,
} from './UpdateWorldExperienceHttpSecretResponseData.ts';

export interface UpdateWorldExperienceHttpSecretResponse {
  data: UpdateWorldExperienceHttpSecretResponseData;
}

export function UpdateWorldExperienceHttpSecretResponseFromJSON(json: any): UpdateWorldExperienceHttpSecretResponse {
  return UpdateWorldExperienceHttpSecretResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceHttpSecretResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceHttpSecretResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceHttpSecretResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceHttpSecretResponseToJSON(value?: UpdateWorldExperienceHttpSecretResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceHttpSecretResponseDataToJSON(value.data),
  };
}

