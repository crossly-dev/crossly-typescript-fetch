import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWindowResponseData,
  GetSpatialSceneWindowResponseDataFromJSON,
  GetSpatialSceneWindowResponseDataFromJSONTyped,
  GetSpatialSceneWindowResponseDataToJSON,
} from './GetSpatialSceneWindowResponseData.ts';

export interface GetSpatialSceneWindowResponse {
  data: GetSpatialSceneWindowResponseData;
}

export function GetSpatialSceneWindowResponseFromJSON(json: any): GetSpatialSceneWindowResponse {
  return GetSpatialSceneWindowResponseFromJSONTyped(json, false);
}

export function GetSpatialSceneWindowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWindowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialSceneWindowResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialSceneWindowResponseToJSON(value?: GetSpatialSceneWindowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialSceneWindowResponseDataToJSON(value.data),
  };
}

