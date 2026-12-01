import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageRestoreResponseData {
  restored: boolean;
  deletedAt: any | null;
}

export function CreateWorldGamePackageRestoreResponseDataFromJSON(json: any): CreateWorldGamePackageRestoreResponseData {
  return CreateWorldGamePackageRestoreResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGamePackageRestoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRestoreResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'restored': json['restored'],
    'deletedAt': json['deletedAt'],
  };
}

export function CreateWorldGamePackageRestoreResponseDataToJSON(value?: CreateWorldGamePackageRestoreResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'restored': value.restored,
    'deletedAt': value.deletedAt,
  };
}

