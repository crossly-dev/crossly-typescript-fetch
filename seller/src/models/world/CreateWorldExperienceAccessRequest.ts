import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceAccessRequest {
  visibility: CreateWorldExperienceAccessRequestVisibilityEnum;
}

export enum CreateWorldExperienceAccessRequestVisibilityEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public',
  Friends = 'friends'
}

export function CreateWorldExperienceAccessRequestFromJSON(json: any): CreateWorldExperienceAccessRequest {
  return CreateWorldExperienceAccessRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceAccessRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAccessRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visibility': json['visibility'],
  };
}

export function CreateWorldExperienceAccessRequestToJSON(value?: CreateWorldExperienceAccessRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visibility': value.visibility,
  };
}

