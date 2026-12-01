import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCreationResponseDataFiles {
  sha256?: string | null;
  kind: GetCreatorCreationResponseDataFilesKindEnum;
  bytes?: number | null;
  path: string;
  reviewed: boolean;
  /**
   * "Copy path" for MML references (./assets/<file>).
   */
  copyPath?: string | null;
  createdAt?: string | null;
}

export enum GetCreatorCreationResponseDataFilesKindEnum {
  Image = 'image',
  Glb = 'glb',
  Png = 'png',
  Wav = 'wav',
  Mml = 'mml'
}

export function GetCreatorCreationResponseDataFilesFromJSON(json: any): GetCreatorCreationResponseDataFiles {
  return GetCreatorCreationResponseDataFilesFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataFilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataFiles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sha256': !exists(json, 'sha256') ? undefined : json['sha256'],
    'kind': json['kind'],
    'bytes': !exists(json, 'bytes') ? undefined : json['bytes'],
    'path': json['path'],
    'reviewed': json['reviewed'],
    'copyPath': !exists(json, 'copyPath') ? undefined : json['copyPath'],
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
  };
}

export function GetCreatorCreationResponseDataFilesToJSON(value?: GetCreatorCreationResponseDataFiles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sha256': value.sha256,
    'kind': value.kind,
    'bytes': value.bytes,
    'path': value.path,
    'reviewed': value.reviewed,
    'copyPath': value.copyPath,
    'createdAt': value.createdAt,
  };
}

