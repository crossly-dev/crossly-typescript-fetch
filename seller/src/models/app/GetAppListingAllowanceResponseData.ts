import { exists, mapValues } from '../../runtime.ts';
export interface GetAppListingAllowanceResponseData {
  granted: boolean;
  enabled: boolean;
  /**
   * 'separate' = own pool; 'shared' = counts toward the seller's plan. Staff-set, read-only here.
   */
  limitMode: GetAppListingAllowanceResponseDataLimitModeEnum;
  /**
   * Separate mode: 'total' live managed listings, or 'monthly' admitted this month.
   */
  limitPeriod: GetAppListingAllowanceResponseDataLimitPeriodEnum;
  perSellerListingLimit: number;
  platforms: Array<string>;
  note?: string | null;
  /**
   * Staff marked the app trusted for Crossly Shop space: its listings sit on top of the seller's selling limit.
   */
  trustedForShopSpace: boolean;
}

export enum GetAppListingAllowanceResponseDataLimitModeEnum {
  Separate = 'separate',
  Shared = 'shared'
}/**
*/
export enum GetAppListingAllowanceResponseDataLimitPeriodEnum {
  Monthly = 'monthly',
  Total = 'total'
}

export function GetAppListingAllowanceResponseDataFromJSON(json: any): GetAppListingAllowanceResponseData {
  return GetAppListingAllowanceResponseDataFromJSONTyped(json, false);
}

export function GetAppListingAllowanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppListingAllowanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'granted': json['granted'],
    'enabled': json['enabled'],
    'limitMode': json['limitMode'],
    'limitPeriod': json['limitPeriod'],
    'perSellerListingLimit': json['perSellerListingLimit'],
    'platforms': json['platforms'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'trustedForShopSpace': json['trustedForShopSpace'],
  };
}

export function GetAppListingAllowanceResponseDataToJSON(value?: GetAppListingAllowanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'granted': value.granted,
    'enabled': value.enabled,
    'limitMode': value.limitMode,
    'limitPeriod': value.limitPeriod,
    'perSellerListingLimit': value.perSellerListingLimit,
    'platforms': value.platforms,
    'note': value.note,
    'trustedForShopSpace': value.trustedForShopSpace,
  };
}

