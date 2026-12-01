import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceServerShutdownResponseData,
  CreateWorldExperienceServerShutdownResponseDataFromJSON,
  CreateWorldExperienceServerShutdownResponseDataFromJSONTyped,
  CreateWorldExperienceServerShutdownResponseDataToJSON,
} from './CreateWorldExperienceServerShutdownResponseData.ts';

export interface CreateWorldExperienceServerShutdownResponse {
  data: CreateWorldExperienceServerShutdownResponseData;
}

export function CreateWorldExperienceServerShutdownResponseFromJSON(json: any): CreateWorldExperienceServerShutdownResponse {
  return CreateWorldExperienceServerShutdownResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceServerShutdownResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceServerShutdownResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceServerShutdownResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceServerShutdownResponseToJSON(value?: CreateWorldExperienceServerShutdownResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceServerShutdownResponseDataToJSON(value.data),
  };
}

