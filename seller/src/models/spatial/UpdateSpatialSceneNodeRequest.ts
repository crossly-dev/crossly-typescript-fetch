import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialSceneNodeRequest {
  position: Array<number>;
}

export function UpdateSpatialSceneNodeRequestFromJSON(json: any): UpdateSpatialSceneNodeRequest {
  return UpdateSpatialSceneNodeRequestFromJSONTyped(json, false);
}

export function UpdateSpatialSceneNodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneNodeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': json['position'],
  };
}

export function UpdateSpatialSceneNodeRequestToJSON(value?: UpdateSpatialSceneNodeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
  };
}

