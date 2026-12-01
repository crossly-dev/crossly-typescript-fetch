import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorExperienceKeyRotateRequest {
  overlapHours?: number;
}

export function CreateCreatorExperienceKeyRotateRequestFromJSON(json: any): CreateCreatorExperienceKeyRotateRequest {
  return CreateCreatorExperienceKeyRotateRequestFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'overlapHours': !exists(json, 'overlapHours') ? undefined : json['overlapHours'],
  };
}

export function CreateCreatorExperienceKeyRotateRequestToJSON(value?: CreateCreatorExperienceKeyRotateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'overlapHours': value.overlapHours,
  };
}

