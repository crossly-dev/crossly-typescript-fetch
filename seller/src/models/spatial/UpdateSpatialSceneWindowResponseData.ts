import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialSceneWindowResponseData {
  picks: Array<string>;
}

export function UpdateSpatialSceneWindowResponseDataFromJSON(json: any): UpdateSpatialSceneWindowResponseData {
  return UpdateSpatialSceneWindowResponseDataFromJSONTyped(json, false);
}

export function UpdateSpatialSceneWindowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneWindowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'picks': json['picks'],
  };
}

export function UpdateSpatialSceneWindowResponseDataToJSON(value?: UpdateSpatialSceneWindowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'picks': value.picks,
  };
}

