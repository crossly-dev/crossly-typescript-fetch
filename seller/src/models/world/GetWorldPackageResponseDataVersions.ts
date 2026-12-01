import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPackageResponseDataVersions {
  number: number;
  notes: string;
  contentHash: string;
  sha256: string;
  bytes: number;
  nodeCount: number;
  hasScripts: boolean;
  createdAt: string;
}

export function GetWorldPackageResponseDataVersionsFromJSON(json: any): GetWorldPackageResponseDataVersions {
  return GetWorldPackageResponseDataVersionsFromJSONTyped(json, false);
}

export function GetWorldPackageResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageResponseDataVersions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'notes': json['notes'],
    'contentHash': json['contentHash'],
    'sha256': json['sha256'],
    'bytes': json['bytes'],
    'nodeCount': json['nodeCount'],
    'hasScripts': json['hasScripts'],
    'createdAt': json['createdAt'],
  };
}

export function GetWorldPackageResponseDataVersionsToJSON(value?: GetWorldPackageResponseDataVersions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'notes': value.notes,
    'contentHash': value.contentHash,
    'sha256': value.sha256,
    'bytes': value.bytes,
    'nodeCount': value.nodeCount,
    'hasScripts': value.hasScripts,
    'createdAt': value.createdAt,
  };
}

