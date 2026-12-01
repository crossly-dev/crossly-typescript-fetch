import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialSceneShopLayoutRequest {
  layout: any | null;
}

export function UpdateSpatialSceneShopLayoutRequestFromJSON(json: any): UpdateSpatialSceneShopLayoutRequest {
  return UpdateSpatialSceneShopLayoutRequestFromJSONTyped(json, false);
}

export function UpdateSpatialSceneShopLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
  };
}

export function UpdateSpatialSceneShopLayoutRequestToJSON(value?: UpdateSpatialSceneShopLayoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'layout': value.layout,
  };
}

