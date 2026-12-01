import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneWindowResponseData,
  UpdateSpatialSceneWindowResponseDataFromJSON,
  UpdateSpatialSceneWindowResponseDataFromJSONTyped,
  UpdateSpatialSceneWindowResponseDataToJSON,
} from './UpdateSpatialSceneWindowResponseData.ts';

export interface UpdateSpatialSceneWindowResponse {
  data: UpdateSpatialSceneWindowResponseData;
}

export function UpdateSpatialSceneWindowResponseFromJSON(json: any): UpdateSpatialSceneWindowResponse {
  return UpdateSpatialSceneWindowResponseFromJSONTyped(json, false);
}

export function UpdateSpatialSceneWindowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneWindowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialSceneWindowResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialSceneWindowResponseToJSON(value?: UpdateSpatialSceneWindowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialSceneWindowResponseDataToJSON(value.data),
  };
}

