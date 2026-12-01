import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCollabSaveResponseData {
  revision: number;
  seq: number;
}

export function CreateWorldExperiencePlaceCollabSaveResponseDataFromJSON(json: any): CreateWorldExperiencePlaceCollabSaveResponseData {
  return CreateWorldExperiencePlaceCollabSaveResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabSaveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabSaveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'revision': json['revision'],
    'seq': json['seq'],
  };
}

export function CreateWorldExperiencePlaceCollabSaveResponseDataToJSON(value?: CreateWorldExperiencePlaceCollabSaveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'revision': value.revision,
    'seq': value.seq,
  };
}

