import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldGamePackageResponseData {
  deletedAt: string;
  restorableUntil: string;
  deleted: boolean;
}

export function DeleteWorldGamePackageResponseDataFromJSON(json: any): DeleteWorldGamePackageResponseData {
  return DeleteWorldGamePackageResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldGamePackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldGamePackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deletedAt': json['deletedAt'],
    'restorableUntil': json['restorableUntil'],
    'deleted': json['deleted'],
  };
}

export function DeleteWorldGamePackageResponseDataToJSON(value?: DeleteWorldGamePackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deletedAt': value.deletedAt,
    'restorableUntil': value.restorableUntil,
    'deleted': value.deleted,
  };
}

