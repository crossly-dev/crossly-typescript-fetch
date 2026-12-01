import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlacePublishRequest {
  versionId?: string;
  notes?: string;
}

export function CreateWorldExperiencePlacePublishRequestFromJSON(json: any): CreateWorldExperiencePlacePublishRequest {
  return CreateWorldExperiencePlacePublishRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'versionId': !exists(json, 'versionId') ? undefined : json['versionId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateWorldExperiencePlacePublishRequestToJSON(value?: CreateWorldExperiencePlacePublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'versionId': value.versionId,
    'notes': value.notes,
  };
}

