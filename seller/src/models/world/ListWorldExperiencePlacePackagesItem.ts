import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlacePackagesItem {
  /**
   * The package's newest version (null when the package is not yours or was deleted).
   */
  latestVersion?: number | null;
  updateAvailable: boolean;
  packageArchived: boolean;
  /**
   * The copy's root node id in the editor document.
   */
  nodeId: string;
  path: string;
  /**
   * Edited since it was installed (content hash differs).
   */
  modified: boolean;
  packageId: string;
  name: string;
  version: number;
  autoUpdate: boolean;
}

export function ListWorldExperiencePlacePackagesItemFromJSON(json: any): ListWorldExperiencePlacePackagesItem {
  return ListWorldExperiencePlacePackagesItemFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePackagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePackagesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'latestVersion': !exists(json, 'latestVersion') ? undefined : json['latestVersion'],
    'updateAvailable': json['updateAvailable'],
    'packageArchived': json['packageArchived'],
    'nodeId': json['nodeId'],
    'path': json['path'],
    'modified': json['modified'],
    'packageId': json['packageId'],
    'name': json['name'],
    'version': json['version'],
    'autoUpdate': json['autoUpdate'],
  };
}

export function ListWorldExperiencePlacePackagesItemToJSON(value?: ListWorldExperiencePlacePackagesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'latestVersion': value.latestVersion,
    'updateAvailable': value.updateAvailable,
    'packageArchived': value.packageArchived,
    'nodeId': value.nodeId,
    'path': value.path,
    'modified': value.modified,
    'packageId': value.packageId,
    'name': value.name,
    'version': value.version,
    'autoUpdate': value.autoUpdate,
  };
}

