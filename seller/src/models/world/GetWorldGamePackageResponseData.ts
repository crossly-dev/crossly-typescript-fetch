import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGamePackageResponseDataStats,
  GetWorldGamePackageResponseDataStatsFromJSON,
  GetWorldGamePackageResponseDataStatsFromJSONTyped,
  GetWorldGamePackageResponseDataStatsToJSON,
} from './GetWorldGamePackageResponseDataStats.ts';
import {
  GetWorldGamePackageResponseDataVersions,
  GetWorldGamePackageResponseDataVersionsFromJSON,
  GetWorldGamePackageResponseDataVersionsFromJSONTyped,
  GetWorldGamePackageResponseDataVersionsToJSON,
} from './GetWorldGamePackageResponseDataVersions.ts';

export interface GetWorldGamePackageResponseData {
  stats?: GetWorldGamePackageResponseDataStats | null;
  id: string;
  slug: string;
  name: string;
  designId: string;
  createdAt: Date;
  updatedAt: Date;
  unpublishedAt?: Date | null;
  versions: Array<GetWorldGamePackageResponseDataVersions>;
}

export function GetWorldGamePackageResponseDataFromJSON(json: any): GetWorldGamePackageResponseData {
  return GetWorldGamePackageResponseDataFromJSONTyped(json, false);
}

export function GetWorldGamePackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stats': !exists(json, 'stats') ? undefined : GetWorldGamePackageResponseDataStatsFromJSON(json['stats']),
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'designId': json['designId'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'unpublishedAt': !exists(json, 'unpublishedAt') ? undefined : (json['unpublishedAt'] === null ? null : new Date(json['unpublishedAt'])),
    'versions': ((json['versions'] as Array<any>).map(GetWorldGamePackageResponseDataVersionsFromJSON)),
  };
}

export function GetWorldGamePackageResponseDataToJSON(value?: GetWorldGamePackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stats': GetWorldGamePackageResponseDataStatsToJSON(value.stats),
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'designId': value.designId,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'unpublishedAt': value.unpublishedAt === undefined ? undefined : (value.unpublishedAt === null ? null : value.unpublishedAt.toISOString()),
    'versions': ((value.versions as Array<any>).map(GetWorldGamePackageResponseDataVersionsToJSON)),
  };
}

