import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWarehouseResponseDataShellCove,
  GetSpatialSceneWarehouseResponseDataShellCoveFromJSON,
  GetSpatialSceneWarehouseResponseDataShellCoveFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataShellCoveToJSON,
} from './GetSpatialSceneWarehouseResponseDataShellCove.ts';
import {
  GetSpatialSceneWarehouseResponseDataShellWall,
  GetSpatialSceneWarehouseResponseDataShellWallFromJSON,
  GetSpatialSceneWarehouseResponseDataShellWallFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataShellWallToJSON,
} from './GetSpatialSceneWarehouseResponseDataShellWall.ts';

/**
 * Walls and floor, from the room's cosmetics (resolveShell).
 */
export interface GetSpatialSceneWarehouseResponseDataShell {
  theme: GetSpatialSceneWarehouseResponseDataShellThemeEnum;
  wall: GetSpatialSceneWarehouseResponseDataShellWall;
  floor: GetSpatialSceneWarehouseResponseDataShellWall;
  cove: GetSpatialSceneWarehouseResponseDataShellCove;
}

export enum GetSpatialSceneWarehouseResponseDataShellThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Street = 'street',
  Storybook = 'storybook'
}

export function GetSpatialSceneWarehouseResponseDataShellFromJSON(json: any): GetSpatialSceneWarehouseResponseDataShell {
  return GetSpatialSceneWarehouseResponseDataShellFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataShellFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataShell {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': json['theme'],
    'wall': GetSpatialSceneWarehouseResponseDataShellWallFromJSON(json['wall']),
    'floor': GetSpatialSceneWarehouseResponseDataShellWallFromJSON(json['floor']),
    'cove': GetSpatialSceneWarehouseResponseDataShellCoveFromJSON(json['cove']),
  };
}

export function GetSpatialSceneWarehouseResponseDataShellToJSON(value?: GetSpatialSceneWarehouseResponseDataShell | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'theme': value.theme,
    'wall': GetSpatialSceneWarehouseResponseDataShellWallToJSON(value.wall),
    'floor': GetSpatialSceneWarehouseResponseDataShellWallToJSON(value.floor),
    'cove': GetSpatialSceneWarehouseResponseDataShellCoveToJSON(value.cove),
  };
}

