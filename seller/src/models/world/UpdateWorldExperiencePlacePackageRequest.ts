import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperiencePlacePackageRequest {
  autoUpdate: boolean;
}

export function UpdateWorldExperiencePlacePackageRequestFromJSON(json: any): UpdateWorldExperiencePlacePackageRequest {
  return UpdateWorldExperiencePlacePackageRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlacePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlacePackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoUpdate': json['autoUpdate'],
  };
}

export function UpdateWorldExperiencePlacePackageRequestToJSON(value?: UpdateWorldExperiencePlacePackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoUpdate': value.autoUpdate,
  };
}

