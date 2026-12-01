import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialShopStaffResponseData,
  GetSpatialShopStaffResponseDataFromJSON,
  GetSpatialShopStaffResponseDataFromJSONTyped,
  GetSpatialShopStaffResponseDataToJSON,
} from './GetSpatialShopStaffResponseData.ts';

export interface GetSpatialShopStaffResponse {
  data: GetSpatialShopStaffResponseData;
}

export function GetSpatialShopStaffResponseFromJSON(json: any): GetSpatialShopStaffResponse {
  return GetSpatialShopStaffResponseFromJSONTyped(json, false);
}

export function GetSpatialShopStaffResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopStaffResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialShopStaffResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialShopStaffResponseToJSON(value?: GetSpatialShopStaffResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialShopStaffResponseDataToJSON(value.data),
  };
}

