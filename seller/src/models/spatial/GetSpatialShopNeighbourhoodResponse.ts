import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialShopNeighbourhoodResponseData,
  GetSpatialShopNeighbourhoodResponseDataFromJSON,
  GetSpatialShopNeighbourhoodResponseDataFromJSONTyped,
  GetSpatialShopNeighbourhoodResponseDataToJSON,
} from './GetSpatialShopNeighbourhoodResponseData.ts';

export interface GetSpatialShopNeighbourhoodResponse {
  data: GetSpatialShopNeighbourhoodResponseData;
}

export function GetSpatialShopNeighbourhoodResponseFromJSON(json: any): GetSpatialShopNeighbourhoodResponse {
  return GetSpatialShopNeighbourhoodResponseFromJSONTyped(json, false);
}

export function GetSpatialShopNeighbourhoodResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopNeighbourhoodResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialShopNeighbourhoodResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialShopNeighbourhoodResponseToJSON(value?: GetSpatialShopNeighbourhoodResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialShopNeighbourhoodResponseDataToJSON(value.data),
  };
}

