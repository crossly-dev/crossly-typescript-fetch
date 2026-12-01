import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWarehouseResponseDataShellWall {
  /**
   * Texture family under /models/textures — `<family>_{albedo,normal,rough}.jpg`.
   */
  family: string;
  /**
   * How many metres of wall or floor one tile of the scan covers.
   */
  metresPerTile: number;
  /**
   * Multiplier over the scanned albedo. White means "the scan as measured",
   * which is the default for the same reason it is in `surfaceMaterial`: the
   * photograph already carries the colour, and multiplying an authored tint
   * over it double-darkens every surface.
   */
  tint: string;
  /**
   * Multiplier over the scanned roughness map — NOT the roughness itself.
   * three computes `roughness * roughnessMap.g`, so 1 means "believe the
   * scan", which is the honest default for a material somebody chose.
   */
  roughness: number;
}

export function GetSpatialSceneWarehouseResponseDataShellWallFromJSON(json: any): GetSpatialSceneWarehouseResponseDataShellWall {
  return GetSpatialSceneWarehouseResponseDataShellWallFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataShellWallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataShellWall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'family': json['family'],
    'metresPerTile': json['metresPerTile'],
    'tint': json['tint'],
    'roughness': json['roughness'],
  };
}

export function GetSpatialSceneWarehouseResponseDataShellWallToJSON(value?: GetSpatialSceneWarehouseResponseDataShellWall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'family': value.family,
    'metresPerTile': value.metresPerTile,
    'tint': value.tint,
    'roughness': value.roughness,
  };
}

