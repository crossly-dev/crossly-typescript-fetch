import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialShopStaffWageResponseData {
  grantId: string;
  wageWeeklyCents?: number | null;
}

export function UpdateSpatialShopStaffWageResponseDataFromJSON(json: any): UpdateSpatialShopStaffWageResponseData {
  return UpdateSpatialShopStaffWageResponseDataFromJSONTyped(json, false);
}

export function UpdateSpatialShopStaffWageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialShopStaffWageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grantId': json['grantId'],
    'wageWeeklyCents': !exists(json, 'wageWeeklyCents') ? undefined : json['wageWeeklyCents'],
  };
}

export function UpdateSpatialShopStaffWageResponseDataToJSON(value?: UpdateSpatialShopStaffWageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grantId': value.grantId,
    'wageWeeklyCents': value.wageWeeklyCents,
  };
}

