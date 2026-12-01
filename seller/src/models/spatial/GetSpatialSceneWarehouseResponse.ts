import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWarehouseResponseData,
  GetSpatialSceneWarehouseResponseDataFromJSON,
  GetSpatialSceneWarehouseResponseDataFromJSONTyped,
  GetSpatialSceneWarehouseResponseDataToJSON,
} from './GetSpatialSceneWarehouseResponseData.ts';

export interface GetSpatialSceneWarehouseResponse {
  data: GetSpatialSceneWarehouseResponseData;
}

export function GetSpatialSceneWarehouseResponseFromJSON(json: any): GetSpatialSceneWarehouseResponse {
  return GetSpatialSceneWarehouseResponseFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialSceneWarehouseResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialSceneWarehouseResponseToJSON(value?: GetSpatialSceneWarehouseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialSceneWarehouseResponseDataToJSON(value.data),
  };
}

