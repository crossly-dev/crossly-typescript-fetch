import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCollabScriptCommitResponseData {
  seq: number;
  source: string;
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSON(json: any): CreateWorldExperiencePlaceCollabScriptCommitResponseData {
  return CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabScriptCommitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'source': json['source'],
  };
}

export function CreateWorldExperiencePlaceCollabScriptCommitResponseDataToJSON(value?: CreateWorldExperiencePlaceCollabScriptCommitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'source': value.source,
  };
}

