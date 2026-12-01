import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneNodeResponseData,
  UpdateSpatialSceneNodeResponseDataFromJSON,
  UpdateSpatialSceneNodeResponseDataFromJSONTyped,
  UpdateSpatialSceneNodeResponseDataToJSON,
} from './UpdateSpatialSceneNodeResponseData.ts';

export interface UpdateSpatialSceneNodeResponse {
  data: UpdateSpatialSceneNodeResponseData;
}

export function UpdateSpatialSceneNodeResponseFromJSON(json: any): UpdateSpatialSceneNodeResponse {
  return UpdateSpatialSceneNodeResponseFromJSONTyped(json, false);
}

export function UpdateSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneNodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialSceneNodeResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialSceneNodeResponseToJSON(value?: UpdateSpatialSceneNodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialSceneNodeResponseDataToJSON(value.data),
  };
}

