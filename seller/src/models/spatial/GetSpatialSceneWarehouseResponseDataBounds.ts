import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWarehouseResponseDataBounds {
  min: Array<number>;
  max: Array<number>;
}

export function GetSpatialSceneWarehouseResponseDataBoundsFromJSON(json: any): GetSpatialSceneWarehouseResponseDataBounds {
  return GetSpatialSceneWarehouseResponseDataBoundsFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataBoundsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataBounds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'min': json['min'],
    'max': json['max'],
  };
}

export function GetSpatialSceneWarehouseResponseDataBoundsToJSON(value?: GetSpatialSceneWarehouseResponseDataBounds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'min': value.min,
    'max': value.max,
  };
}

