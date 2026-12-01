import { exists, mapValues } from '../../runtime.ts';
export interface DeleteSpatialSceneNodeResponseData {
  removed: number;
}

export function DeleteSpatialSceneNodeResponseDataFromJSON(json: any): DeleteSpatialSceneNodeResponseData {
  return DeleteSpatialSceneNodeResponseDataFromJSONTyped(json, false);
}

export function DeleteSpatialSceneNodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
  };
}

export function DeleteSpatialSceneNodeResponseDataToJSON(value?: DeleteSpatialSceneNodeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
  };
}

