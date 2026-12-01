import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWarehouseResponseDataShellCove {
  colour?: string | null;
  intensity: number;
}

export function GetSpatialSceneWarehouseResponseDataShellCoveFromJSON(json: any): GetSpatialSceneWarehouseResponseDataShellCove {
  return GetSpatialSceneWarehouseResponseDataShellCoveFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataShellCoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataShellCove {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colour': !exists(json, 'colour') ? undefined : json['colour'],
    'intensity': json['intensity'],
  };
}

export function GetSpatialSceneWarehouseResponseDataShellCoveToJSON(value?: GetSpatialSceneWarehouseResponseDataShellCove | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'colour': value.colour,
    'intensity': value.intensity,
  };
}

