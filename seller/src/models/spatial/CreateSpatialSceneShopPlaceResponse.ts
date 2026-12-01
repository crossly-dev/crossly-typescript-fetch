import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialSceneShopPlaceResponseData,
  CreateSpatialSceneShopPlaceResponseDataFromJSON,
  CreateSpatialSceneShopPlaceResponseDataFromJSONTyped,
  CreateSpatialSceneShopPlaceResponseDataToJSON,
} from './CreateSpatialSceneShopPlaceResponseData.ts';

export interface CreateSpatialSceneShopPlaceResponse {
  data?: CreateSpatialSceneShopPlaceResponseData | null;
}

export function CreateSpatialSceneShopPlaceResponseFromJSON(json: any): CreateSpatialSceneShopPlaceResponse {
  return CreateSpatialSceneShopPlaceResponseFromJSONTyped(json, false);
}

export function CreateSpatialSceneShopPlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneShopPlaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : CreateSpatialSceneShopPlaceResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialSceneShopPlaceResponseToJSON(value?: CreateSpatialSceneShopPlaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialSceneShopPlaceResponseDataToJSON(value.data),
  };
}

