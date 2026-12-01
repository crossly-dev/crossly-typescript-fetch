import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialShopStaffResponseData {
  enabled: boolean;
  shopId: any | null;
  staff: any | null;
}

export function GetSpatialShopStaffResponseDataFromJSON(json: any): GetSpatialShopStaffResponseData {
  return GetSpatialShopStaffResponseDataFromJSONTyped(json, false);
}

export function GetSpatialShopStaffResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopStaffResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'shopId': json['shopId'],
    'staff': json['staff'],
  };
}

export function GetSpatialShopStaffResponseDataToJSON(value?: GetSpatialShopStaffResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'shopId': value.shopId,
    'staff': value.staff,
  };
}

