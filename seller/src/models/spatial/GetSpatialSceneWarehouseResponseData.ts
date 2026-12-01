import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWarehouseResponseDataBounds,
  GetSpatialSceneWarehouseResponseDataBoundsFromJSON,
  GetSpatialSceneWarehouseResponseDataBoundsFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataBoundsToJSON,
} from './GetSpatialSceneWarehouseResponseDataBounds.ts';
import {
  GetSpatialSceneWarehouseResponseDataCamera,
  GetSpatialSceneWarehouseResponseDataCameraFromJSON,
  GetSpatialSceneWarehouseResponseDataCameraFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataCameraToJSON,
} from './GetSpatialSceneWarehouseResponseDataCamera.ts';
import {
  GetSpatialSceneWarehouseResponseDataRacks,
  GetSpatialSceneWarehouseResponseDataRacksFromJSON,
  GetSpatialSceneWarehouseResponseDataRacksFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataRacksToJSON,
} from './GetSpatialSceneWarehouseResponseDataRacks.ts';
import {
  GetSpatialSceneWarehouseResponseDataRoom,
  GetSpatialSceneWarehouseResponseDataRoomFromJSON,
  GetSpatialSceneWarehouseResponseDataRoomFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataRoomToJSON,
} from './GetSpatialSceneWarehouseResponseDataRoom.ts';
import {
  GetSpatialSceneWarehouseResponseDataShell,
  GetSpatialSceneWarehouseResponseDataShellFromJSON,
  GetSpatialSceneWarehouseResponseDataShellFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataShellToJSON,
} from './GetSpatialSceneWarehouseResponseDataShell.ts';
import {
  GetSpatialSceneWarehouseResponseDataStats,
  GetSpatialSceneWarehouseResponseDataStatsFromJSON,
  GetSpatialSceneWarehouseResponseDataStatsFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataStatsToJSON,
} from './GetSpatialSceneWarehouseResponseDataStats.ts';
import {
  GetSpatialSceneWarehouseResponseDataZones,
  GetSpatialSceneWarehouseResponseDataZonesFromJSON,
  GetSpatialSceneWarehouseResponseDataZonesFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataZonesToJSON,
} from './GetSpatialSceneWarehouseResponseDataZones.ts';

export interface GetSpatialSceneWarehouseResponseData {
  version: number;
  kind: string;
  zones: Array<GetSpatialSceneWarehouseResponseDataZones>;
  racks: Array<GetSpatialSceneWarehouseResponseDataRacks>;
  bounds: GetSpatialSceneWarehouseResponseDataBounds;
  camera: GetSpatialSceneWarehouseResponseDataCamera;
  room: GetSpatialSceneWarehouseResponseDataRoom;
  shell: GetSpatialSceneWarehouseResponseDataShell;
  stats: GetSpatialSceneWarehouseResponseDataStats;
}

export function GetSpatialSceneWarehouseResponseDataFromJSON(json: any): GetSpatialSceneWarehouseResponseData {
  return GetSpatialSceneWarehouseResponseDataFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'kind': json['kind'],
    'zones': ((json['zones'] as Array<any>).map(GetSpatialSceneWarehouseResponseDataZonesFromJSON)),
    'racks': ((json['racks'] as Array<any>).map(GetSpatialSceneWarehouseResponseDataRacksFromJSON)),
    'bounds': GetSpatialSceneWarehouseResponseDataBoundsFromJSON(json['bounds']),
    'camera': GetSpatialSceneWarehouseResponseDataCameraFromJSON(json['camera']),
    'room': GetSpatialSceneWarehouseResponseDataRoomFromJSON(json['room']),
    'shell': GetSpatialSceneWarehouseResponseDataShellFromJSON(json['shell']),
    'stats': GetSpatialSceneWarehouseResponseDataStatsFromJSON(json['stats']),
  };
}

export function GetSpatialSceneWarehouseResponseDataToJSON(value?: GetSpatialSceneWarehouseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'kind': value.kind,
    'zones': ((value.zones as Array<any>).map(GetSpatialSceneWarehouseResponseDataZonesToJSON)),
    'racks': ((value.racks as Array<any>).map(GetSpatialSceneWarehouseResponseDataRacksToJSON)),
    'bounds': GetSpatialSceneWarehouseResponseDataBoundsToJSON(value.bounds),
    'camera': GetSpatialSceneWarehouseResponseDataCameraToJSON(value.camera),
    'room': GetSpatialSceneWarehouseResponseDataRoomToJSON(value.room),
    'shell': GetSpatialSceneWarehouseResponseDataShellToJSON(value.shell),
    'stats': GetSpatialSceneWarehouseResponseDataStatsToJSON(value.stats),
  };
}

