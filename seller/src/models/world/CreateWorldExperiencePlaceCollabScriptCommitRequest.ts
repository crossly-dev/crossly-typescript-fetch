import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCollabScriptCommitRequest {
  source?: string;
  baseSource?: string;
}

export function CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSON(json: any): CreateWorldExperiencePlaceCollabScriptCommitRequest {
  return CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabScriptCommitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': !exists(json, 'source') ? undefined : json['source'],
    'baseSource': !exists(json, 'baseSource') ? undefined : json['baseSource'],
  };
}

export function CreateWorldExperiencePlaceCollabScriptCommitRequestToJSON(value?: CreateWorldExperiencePlaceCollabScriptCommitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'baseSource': value.baseSource,
  };
}

