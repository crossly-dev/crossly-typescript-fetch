import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneAttentionResponseData,
  GetSpatialSceneAttentionResponseDataFromJSON,
  GetSpatialSceneAttentionResponseDataFromJSONTyped,
  GetSpatialSceneAttentionResponseDataToJSON,
} from './GetSpatialSceneAttentionResponseData.ts';

export interface GetSpatialSceneAttentionResponse {
  data: GetSpatialSceneAttentionResponseData;
}

export function GetSpatialSceneAttentionResponseFromJSON(json: any): GetSpatialSceneAttentionResponse {
  return GetSpatialSceneAttentionResponseFromJSONTyped(json, false);
}

export function GetSpatialSceneAttentionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneAttentionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialSceneAttentionResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialSceneAttentionResponseToJSON(value?: GetSpatialSceneAttentionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialSceneAttentionResponseDataToJSON(value.data),
  };
}

