import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneNodeResponseDataTransform {
  position?: Array<number> | null;
  rotation?: Array<number> | null;
  /**
   * Uniform scale. Escape hatch for scenery only — stock is never rescaled,
   * because a mis-scaled item is a lie about how much room it takes.
   */
  scale?: number | null;
}

export function CreateSpatialSceneNodeResponseDataTransformFromJSON(json: any): CreateSpatialSceneNodeResponseDataTransform {
  return CreateSpatialSceneNodeResponseDataTransformFromJSONTyped(json, false);
}

export function CreateSpatialSceneNodeResponseDataTransformFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeResponseDataTransform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': !exists(json, 'position') ? undefined : json['position'],
    'rotation': !exists(json, 'rotation') ? undefined : json['rotation'],
    'scale': !exists(json, 'scale') ? undefined : json['scale'],
  };
}

export function CreateSpatialSceneNodeResponseDataTransformToJSON(value?: CreateSpatialSceneNodeResponseDataTransform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
    'rotation': value.rotation,
    'scale': value.scale,
  };
}

