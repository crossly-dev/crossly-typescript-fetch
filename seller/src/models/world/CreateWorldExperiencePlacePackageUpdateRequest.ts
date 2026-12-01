import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlacePackageUpdateRequest {
  version?: number;
  force?: boolean;
}

export function CreateWorldExperiencePlacePackageUpdateRequestFromJSON(json: any): CreateWorldExperiencePlacePackageUpdateRequest {
  return CreateWorldExperiencePlacePackageUpdateRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageUpdateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': !exists(json, 'version') ? undefined : json['version'],
    'force': !exists(json, 'force') ? undefined : json['force'],
  };
}

export function CreateWorldExperiencePlacePackageUpdateRequestToJSON(value?: CreateWorldExperiencePlacePackageUpdateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'force': value.force,
  };
}

