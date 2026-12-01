import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceVersionRequest {
  bundle: any | null;
  notes?: string;
}

export function CreateWorldExperiencePlaceVersionRequestFromJSON(json: any): CreateWorldExperiencePlaceVersionRequest {
  return CreateWorldExperiencePlaceVersionRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceVersionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bundle': json['bundle'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateWorldExperiencePlaceVersionRequestToJSON(value?: CreateWorldExperiencePlaceVersionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bundle': value.bundle,
    'notes': value.notes,
  };
}

