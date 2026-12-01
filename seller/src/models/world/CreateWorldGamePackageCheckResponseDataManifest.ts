import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageCheckResponseDataManifest {
  id: string;
  name: string;
  version: string;
  mode: CreateWorldGamePackageCheckResponseDataManifestModeEnum;
}

export enum CreateWorldGamePackageCheckResponseDataManifestModeEnum {
  Object = 'object',
  Table = 'table',
  Arena = 'arena'
}

export function CreateWorldGamePackageCheckResponseDataManifestFromJSON(json: any): CreateWorldGamePackageCheckResponseDataManifest {
  return CreateWorldGamePackageCheckResponseDataManifestFromJSONTyped(json, false);
}

export function CreateWorldGamePackageCheckResponseDataManifestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponseDataManifest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'version': json['version'],
    'mode': json['mode'],
  };
}

export function CreateWorldGamePackageCheckResponseDataManifestToJSON(value?: CreateWorldGamePackageCheckResponseDataManifest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'version': value.version,
    'mode': value.mode,
  };
}

