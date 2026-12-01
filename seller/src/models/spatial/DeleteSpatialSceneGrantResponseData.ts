import { exists, mapValues } from '../../runtime.ts';
export interface DeleteSpatialSceneGrantResponseData {
  removed: boolean;
}

export function DeleteSpatialSceneGrantResponseDataFromJSON(json: any): DeleteSpatialSceneGrantResponseData {
  return DeleteSpatialSceneGrantResponseDataFromJSONTyped(json, false);
}

export function DeleteSpatialSceneGrantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneGrantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
  };
}

export function DeleteSpatialSceneGrantResponseDataToJSON(value?: DeleteSpatialSceneGrantResponseData | null): any {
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

