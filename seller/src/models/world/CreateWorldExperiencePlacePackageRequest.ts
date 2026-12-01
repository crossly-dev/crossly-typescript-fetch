import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlacePackageRequest {
  packageId: string;
  version?: number;
  parentId?: string;
  autoUpdate?: boolean;
}

export function CreateWorldExperiencePlacePackageRequestFromJSON(json: any): CreateWorldExperiencePlacePackageRequest {
  return CreateWorldExperiencePlacePackageRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'packageId': json['packageId'],
    'version': !exists(json, 'version') ? undefined : json['version'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'autoUpdate': !exists(json, 'autoUpdate') ? undefined : json['autoUpdate'],
  };
}

export function CreateWorldExperiencePlacePackageRequestToJSON(value?: CreateWorldExperiencePlacePackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'packageId': value.packageId,
    'version': value.version,
    'parentId': value.parentId,
    'autoUpdate': value.autoUpdate,
  };
}

