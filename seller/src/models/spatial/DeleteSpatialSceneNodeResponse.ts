import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteSpatialSceneNodeResponseData,
  DeleteSpatialSceneNodeResponseDataFromJSON,
  DeleteSpatialSceneNodeResponseDataFromJSONTyped,
  DeleteSpatialSceneNodeResponseDataToJSON,
} from './DeleteSpatialSceneNodeResponseData.ts';

export interface DeleteSpatialSceneNodeResponse {
  data: DeleteSpatialSceneNodeResponseData;
}

export function DeleteSpatialSceneNodeResponseFromJSON(json: any): DeleteSpatialSceneNodeResponse {
  return DeleteSpatialSceneNodeResponseFromJSONTyped(json, false);
}

export function DeleteSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteSpatialSceneNodeResponseDataFromJSON(json['data']),
  };
}

export function DeleteSpatialSceneNodeResponseToJSON(value?: DeleteSpatialSceneNodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteSpatialSceneNodeResponseDataToJSON(value.data),
  };
}

