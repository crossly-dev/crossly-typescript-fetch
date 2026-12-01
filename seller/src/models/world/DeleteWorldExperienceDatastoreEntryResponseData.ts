import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldExperienceDatastoreEntryResponseData {
  removed: boolean;
  version?: number | null;
}

export function DeleteWorldExperienceDatastoreEntryResponseDataFromJSON(json: any): DeleteWorldExperienceDatastoreEntryResponseData {
  return DeleteWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceDatastoreEntryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
    'version': !exists(json, 'version') ? undefined : json['version'],
  };
}

export function DeleteWorldExperienceDatastoreEntryResponseDataToJSON(value?: DeleteWorldExperienceDatastoreEntryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
    'version': value.version,
  };
}

