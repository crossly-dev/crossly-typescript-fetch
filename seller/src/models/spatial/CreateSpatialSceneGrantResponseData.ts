import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneGrantResponseData {
  granted: string;
}

export function CreateSpatialSceneGrantResponseDataFromJSON(json: any): CreateSpatialSceneGrantResponseData {
  return CreateSpatialSceneGrantResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialSceneGrantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneGrantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'granted': json['granted'],
  };
}

export function CreateSpatialSceneGrantResponseDataToJSON(value?: CreateSpatialSceneGrantResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'granted': value.granted,
  };
}

