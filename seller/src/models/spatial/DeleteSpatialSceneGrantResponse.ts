import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteSpatialSceneGrantResponseData,
  DeleteSpatialSceneGrantResponseDataFromJSON,
  DeleteSpatialSceneGrantResponseDataFromJSONTyped,
  DeleteSpatialSceneGrantResponseDataToJSON,
} from './DeleteSpatialSceneGrantResponseData.ts';

export interface DeleteSpatialSceneGrantResponse {
  data: DeleteSpatialSceneGrantResponseData;
}

export function DeleteSpatialSceneGrantResponseFromJSON(json: any): DeleteSpatialSceneGrantResponse {
  return DeleteSpatialSceneGrantResponseFromJSONTyped(json, false);
}

export function DeleteSpatialSceneGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneGrantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteSpatialSceneGrantResponseDataFromJSON(json['data']),
  };
}

export function DeleteSpatialSceneGrantResponseToJSON(value?: DeleteSpatialSceneGrantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteSpatialSceneGrantResponseDataToJSON(value.data),
  };
}

