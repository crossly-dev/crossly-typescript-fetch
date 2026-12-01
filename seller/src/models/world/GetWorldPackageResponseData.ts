import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPackageResponseDataVersions,
  GetWorldPackageResponseDataVersionsFromJSON,
  GetWorldPackageResponseDataVersionsFromJSONTyped,
  GetWorldPackageResponseDataVersionsToJSON,
} from './GetWorldPackageResponseDataVersions.ts';

export interface GetWorldPackageResponseData {
  id: string;
  name: string;
  description: string;
  latestVersion: number;
  toolboxAssetId?: string | null;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
  /**
   * Places (across your experiences) holding at least one copy, as last indexed.
   */
  places: number;
  versions: Array<GetWorldPackageResponseDataVersions>;
}

export function GetWorldPackageResponseDataFromJSON(json: any): GetWorldPackageResponseData {
  return GetWorldPackageResponseDataFromJSONTyped(json, false);
}

export function GetWorldPackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': json['description'],
    'latestVersion': json['latestVersion'],
    'toolboxAssetId': !exists(json, 'toolboxAssetId') ? undefined : json['toolboxAssetId'],
    'archived': json['archived'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'places': json['places'],
    'versions': ((json['versions'] as Array<any>).map(GetWorldPackageResponseDataVersionsFromJSON)),
  };
}

export function GetWorldPackageResponseDataToJSON(value?: GetWorldPackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'latestVersion': value.latestVersion,
    'toolboxAssetId': value.toolboxAssetId,
    'archived': value.archived,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'places': value.places,
    'versions': ((value.versions as Array<any>).map(GetWorldPackageResponseDataVersionsToJSON)),
  };
}

