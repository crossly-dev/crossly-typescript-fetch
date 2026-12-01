import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWarehouseResponseDataZonesSize,
  GetSpatialSceneWarehouseResponseDataZonesSizeFromJSON,
  GetSpatialSceneWarehouseResponseDataZonesSizeFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataZonesSizeToJSON,
} from './GetSpatialSceneWarehouseResponseDataZonesSize.ts';

export interface GetSpatialSceneWarehouseResponseDataZones {
  id: string;
  code: string;
  label: string;
  /**
   * Centre of the zone's floor area.
   */
  position: Array<number>;
  size: GetSpatialSceneWarehouseResponseDataZonesSize;
}

export function GetSpatialSceneWarehouseResponseDataZonesFromJSON(json: any): GetSpatialSceneWarehouseResponseDataZones {
  return GetSpatialSceneWarehouseResponseDataZonesFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataZonesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataZones {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'label': json['label'],
    'position': json['position'],
    'size': GetSpatialSceneWarehouseResponseDataZonesSizeFromJSON(json['size']),
  };
}

export function GetSpatialSceneWarehouseResponseDataZonesToJSON(value?: GetSpatialSceneWarehouseResponseDataZones | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'label': value.label,
    'position': value.position,
    'size': GetSpatialSceneWarehouseResponseDataZonesSizeToJSON(value.size),
  };
}

