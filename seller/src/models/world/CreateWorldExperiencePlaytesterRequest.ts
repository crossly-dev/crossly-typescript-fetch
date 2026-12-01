import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaytesterRequest {
  handle: string;
}

export function CreateWorldExperiencePlaytesterRequestFromJSON(json: any): CreateWorldExperiencePlaytesterRequest {
  return CreateWorldExperiencePlaytesterRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaytesterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaytesterRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
  };
}

export function CreateWorldExperiencePlaytesterRequestToJSON(value?: CreateWorldExperiencePlaytesterRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
  };
}

