import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioEditRequest {
  edits: Array<any>;
  batch?: string;
  note?: string;
}

export function CreateWorldExperiencePlaceStudioEditRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioEditRequest {
  return CreateWorldExperiencePlaceStudioEditRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioEditRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'edits': json['edits'],
    'batch': !exists(json, 'batch') ? undefined : json['batch'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWorldExperiencePlaceStudioEditRequestToJSON(value?: CreateWorldExperiencePlaceStudioEditRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'edits': value.edits,
    'batch': value.batch,
    'note': value.note,
  };
}

