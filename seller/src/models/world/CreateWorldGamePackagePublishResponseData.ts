import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackagePublishResponseData {
  semver: string;
  live: boolean;
  published: boolean;
}

export function CreateWorldGamePackagePublishResponseDataFromJSON(json: any): CreateWorldGamePackagePublishResponseData {
  return CreateWorldGamePackagePublishResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGamePackagePublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackagePublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'semver': json['semver'],
    'live': json['live'],
    'published': json['published'],
  };
}

export function CreateWorldGamePackagePublishResponseDataToJSON(value?: CreateWorldGamePackagePublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'semver': value.semver,
    'live': value.live,
    'published': value.published,
  };
}

