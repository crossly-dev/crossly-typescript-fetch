import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPackagesItem {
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
}

export function ListWorldPackagesItemFromJSON(json: any): ListWorldPackagesItem {
  return ListWorldPackagesItemFromJSONTyped(json, false);
}

export function ListWorldPackagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPackagesItem {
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
  };
}

export function ListWorldPackagesItemToJSON(value?: ListWorldPackagesItem | null): any {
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
  };
}

