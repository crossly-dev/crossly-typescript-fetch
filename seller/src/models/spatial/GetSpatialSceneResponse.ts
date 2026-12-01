import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneResponseData,
  GetSpatialSceneResponseDataFromJSON,
  GetSpatialSceneResponseDataFromJSONTyped,
  GetSpatialSceneResponseDataToJSON,
} from './GetSpatialSceneResponseData.ts';

export interface GetSpatialSceneResponse {
  data: GetSpatialSceneResponseData;
}

export function GetSpatialSceneResponseFromJSON(json: any): GetSpatialSceneResponse {
  return GetSpatialSceneResponseFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialSceneResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialSceneResponseToJSON(value?: GetSpatialSceneResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialSceneResponseDataToJSON(value.data),
  };
}

