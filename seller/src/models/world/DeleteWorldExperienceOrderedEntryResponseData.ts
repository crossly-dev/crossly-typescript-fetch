import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldExperienceOrderedEntryResponseData {
  removed: boolean;
  previous?: number | null;
}

export function DeleteWorldExperienceOrderedEntryResponseDataFromJSON(json: any): DeleteWorldExperienceOrderedEntryResponseData {
  return DeleteWorldExperienceOrderedEntryResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldExperienceOrderedEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceOrderedEntryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
    'previous': !exists(json, 'previous') ? undefined : json['previous'],
  };
}

export function DeleteWorldExperienceOrderedEntryResponseDataToJSON(value?: DeleteWorldExperienceOrderedEntryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
    'previous': value.previous,
  };
}

