import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedResponseSnapshots {
  format: string;
  generatedAt: string;
  itemCount: number;
  bytes: number;
}

export function GetProductFeedResponseSnapshotsFromJSON(json: any): GetProductFeedResponseSnapshots {
  return GetProductFeedResponseSnapshotsFromJSONTyped(json, false);
}

export function GetProductFeedResponseSnapshotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponseSnapshots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'generatedAt': json['generatedAt'],
    'itemCount': json['itemCount'],
    'bytes': json['bytes'],
  };
}

export function GetProductFeedResponseSnapshotsToJSON(value?: GetProductFeedResponseSnapshots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'generatedAt': value.generatedAt,
    'itemCount': value.itemCount,
    'bytes': value.bytes,
  };
}

