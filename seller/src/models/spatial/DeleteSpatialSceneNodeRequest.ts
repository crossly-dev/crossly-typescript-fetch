import { exists, mapValues } from '../../runtime.ts';
export interface DeleteSpatialSceneNodeRequest {
  nodeIds: Array<string>;
}

export function DeleteSpatialSceneNodeRequestFromJSON(json: any): DeleteSpatialSceneNodeRequest {
  return DeleteSpatialSceneNodeRequestFromJSONTyped(json, false);
}

export function DeleteSpatialSceneNodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeIds': json['nodeIds'],
  };
}

export function DeleteSpatialSceneNodeRequestToJSON(value?: DeleteSpatialSceneNodeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeIds': value.nodeIds,
  };
}

