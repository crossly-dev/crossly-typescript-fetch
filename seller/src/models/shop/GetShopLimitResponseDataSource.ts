import { exists, mapValues } from '../../runtime.ts';
export interface GetShopLimitResponseDataSource {
  listings: GetShopLimitResponseDataSourceListingsEnum;
  valueCents: GetShopLimitResponseDataSourceValueCentsEnum;
}

export enum GetShopLimitResponseDataSourceListingsEnum {
  Earned = 'earned',
  Grandfathered = 'grandfathered',
  ApprovedRequest = 'approved_request',
  StaffOverride = 'staff_override'
}/**
*/
export enum GetShopLimitResponseDataSourceValueCentsEnum {
  Earned = 'earned',
  Grandfathered = 'grandfathered',
  ApprovedRequest = 'approved_request',
  StaffOverride = 'staff_override'
}

export function GetShopLimitResponseDataSourceFromJSON(json: any): GetShopLimitResponseDataSource {
  return GetShopLimitResponseDataSourceFromJSONTyped(json, false);
}

export function GetShopLimitResponseDataSourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseDataSource {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
    'valueCents': json['valueCents'],
  };
}

export function GetShopLimitResponseDataSourceToJSON(value?: GetShopLimitResponseDataSource | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'valueCents': value.valueCents,
  };
}

