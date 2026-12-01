import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioEditResponseDataInserted {
  index: number;
  path: string;
}

export function CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSON(json: any): CreateWorldExperiencePlaceStudioEditResponseDataInserted {
  return CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioEditResponseDataInsertedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditResponseDataInserted {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'path': json['path'],
  };
}

export function CreateWorldExperiencePlaceStudioEditResponseDataInsertedToJSON(value?: CreateWorldExperiencePlaceStudioEditResponseDataInserted | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'path': value.path,
  };
}

