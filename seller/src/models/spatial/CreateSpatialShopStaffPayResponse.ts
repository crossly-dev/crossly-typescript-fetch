import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialShopStaffPayResponseData,
  CreateSpatialShopStaffPayResponseDataFromJSON,
  CreateSpatialShopStaffPayResponseDataFromJSONTyped,
  CreateSpatialShopStaffPayResponseDataToJSON,
} from './CreateSpatialShopStaffPayResponseData.ts';

export interface CreateSpatialShopStaffPayResponse {
  data: CreateSpatialShopStaffPayResponseData;
}

export function CreateSpatialShopStaffPayResponseFromJSON(json: any): CreateSpatialShopStaffPayResponse {
  return CreateSpatialShopStaffPayResponseFromJSONTyped(json, false);
}

export function CreateSpatialShopStaffPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialShopStaffPayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialShopStaffPayResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialShopStaffPayResponseToJSON(value?: CreateSpatialShopStaffPayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialShopStaffPayResponseDataToJSON(value.data),
  };
}

