import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldPackageRequest {
  name?: string;
  description?: string;
}

export function UpdateWorldPackageRequestFromJSON(json: any): UpdateWorldPackageRequest {
  return UpdateWorldPackageRequestFromJSONTyped(json, false);
}

export function UpdateWorldPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function UpdateWorldPackageRequestToJSON(value?: UpdateWorldPackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
  };
}

