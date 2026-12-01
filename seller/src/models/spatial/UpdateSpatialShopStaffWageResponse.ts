import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialShopStaffWageResponseData,
  UpdateSpatialShopStaffWageResponseDataFromJSON,
  UpdateSpatialShopStaffWageResponseDataFromJSONTyped,
  UpdateSpatialShopStaffWageResponseDataToJSON,
} from './UpdateSpatialShopStaffWageResponseData.ts';

export interface UpdateSpatialShopStaffWageResponse {
  data: UpdateSpatialShopStaffWageResponseData;
}

export function UpdateSpatialShopStaffWageResponseFromJSON(json: any): UpdateSpatialShopStaffWageResponse {
  return UpdateSpatialShopStaffWageResponseFromJSONTyped(json, false);
}

export function UpdateSpatialShopStaffWageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialShopStaffWageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialShopStaffWageResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialShopStaffWageResponseToJSON(value?: UpdateSpatialShopStaffWageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialShopStaffWageResponseDataToJSON(value.data),
  };
}

