import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackagePublishRequest {
  version: string;
}

export function CreateWorldGamePackagePublishRequestFromJSON(json: any): CreateWorldGamePackagePublishRequest {
  return CreateWorldGamePackagePublishRequestFromJSONTyped(json, false);
}

export function CreateWorldGamePackagePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackagePublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
  };
}

export function CreateWorldGamePackagePublishRequestToJSON(value?: CreateWorldGamePackagePublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
  };
}

