import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageUnpublishResponseData {
  published: boolean;
  unpublishedAt: Date;
}

export function CreateWorldGamePackageUnpublishResponseDataFromJSON(json: any): CreateWorldGamePackageUnpublishResponseData {
  return CreateWorldGamePackageUnpublishResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGamePackageUnpublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageUnpublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'published': json['published'],
    'unpublishedAt': (new Date(json['unpublishedAt'])),
  };
}

export function CreateWorldGamePackageUnpublishResponseDataToJSON(value?: CreateWorldGamePackageUnpublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'published': value.published,
    'unpublishedAt': (value.unpublishedAt.toISOString()),
  };
}

