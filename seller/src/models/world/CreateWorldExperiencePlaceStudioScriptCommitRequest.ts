import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioScriptCommitRequest {
  path: string;
  source?: string;
  baseSource?: string;
}

export function CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitRequest {
  return CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'baseSource': !exists(json, 'baseSource') ? undefined : json['baseSource'],
  };
}

export function CreateWorldExperiencePlaceStudioScriptCommitRequestToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'source': value.source,
    'baseSource': value.baseSource,
  };
}

