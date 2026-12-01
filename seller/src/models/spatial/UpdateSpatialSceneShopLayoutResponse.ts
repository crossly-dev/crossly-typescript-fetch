import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneShopLayoutResponseData,
  UpdateSpatialSceneShopLayoutResponseDataFromJSON,
  UpdateSpatialSceneShopLayoutResponseDataFromJSONTyped,
  UpdateSpatialSceneShopLayoutResponseDataToJSON,
} from './UpdateSpatialSceneShopLayoutResponseData.ts';

export interface UpdateSpatialSceneShopLayoutResponse {
  data: UpdateSpatialSceneShopLayoutResponseData;
}

export function UpdateSpatialSceneShopLayoutResponseFromJSON(json: any): UpdateSpatialSceneShopLayoutResponse {
  return UpdateSpatialSceneShopLayoutResponseFromJSONTyped(json, false);
}

export function UpdateSpatialSceneShopLayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialSceneShopLayoutResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialSceneShopLayoutResponseToJSON(value?: UpdateSpatialSceneShopLayoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialSceneShopLayoutResponseDataToJSON(value.data),
  };
}

