import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageResponseDataVersion {
  id: string;
  semver: string;
  designVersion?: number | null;
  state: string;
}

export function CreateWorldGamePackageResponseDataVersionFromJSON(json: any): CreateWorldGamePackageResponseDataVersion {
  return CreateWorldGamePackageResponseDataVersionFromJSONTyped(json, false);
}

export function CreateWorldGamePackageResponseDataVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponseDataVersion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'semver': json['semver'],
    'designVersion': !exists(json, 'designVersion') ? undefined : json['designVersion'],
    'state': json['state'],
  };
}

export function CreateWorldGamePackageResponseDataVersionToJSON(value?: CreateWorldGamePackageResponseDataVersion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'semver': value.semver,
    'designVersion': value.designVersion,
    'state': value.state,
  };
}

