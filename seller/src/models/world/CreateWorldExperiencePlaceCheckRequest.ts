import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCheckRequest {
  project: any | null;
}

export function CreateWorldExperiencePlaceCheckRequestFromJSON(json: any): CreateWorldExperiencePlaceCheckRequest {
  return CreateWorldExperiencePlaceCheckRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'project': json['project'],
  };
}

export function CreateWorldExperiencePlaceCheckRequestToJSON(value?: CreateWorldExperiencePlaceCheckRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'project': value.project,
  };
}

