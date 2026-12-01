import { exists, mapValues } from '../../runtime.ts';
import {
  GetPlatformLimitResponseEbaySellingCap,
  GetPlatformLimitResponseEbaySellingCapFromJSON,
  GetPlatformLimitResponseEbaySellingCapFromJSONTyped,
  GetPlatformLimitResponseEbaySellingCapToJSON,
} from './GetPlatformLimitResponseEbaySellingCap.ts';

export interface GetPlatformLimitResponseEbay {
  platform: string;
  used: number;
  limit: number;
  remaining: number;
  /**
   * False if the user hasn't picked a tier (we default to 250 but
   * flag it so the UI can prompt).
   */
  tierConfigured: boolean;
  respectQuota: boolean;
  periodStart: string;
  /**
   * Approximate cost if `used` overflows `limit` — informational.
   */
  perOverageFeeUsd: number;
  sellingCap?: GetPlatformLimitResponseEbaySellingCap | null;
}

export function GetPlatformLimitResponseEbayFromJSON(json: any): GetPlatformLimitResponseEbay {
  return GetPlatformLimitResponseEbayFromJSONTyped(json, false);
}

export function GetPlatformLimitResponseEbayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPlatformLimitResponseEbay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'used': json['used'],
    'limit': json['limit'],
    'remaining': json['remaining'],
    'tierConfigured': json['tierConfigured'],
    'respectQuota': json['respectQuota'],
    'periodStart': json['periodStart'],
    'perOverageFeeUsd': json['perOverageFeeUsd'],
    'sellingCap': !exists(json, 'sellingCap') ? undefined : GetPlatformLimitResponseEbaySellingCapFromJSON(json['sellingCap']),
  };
}

export function GetPlatformLimitResponseEbayToJSON(value?: GetPlatformLimitResponseEbay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'used': value.used,
    'limit': value.limit,
    'remaining': value.remaining,
    'tierConfigured': value.tierConfigured,
    'respectQuota': value.respectQuota,
    'periodStart': value.periodStart,
    'perOverageFeeUsd': value.perOverageFeeUsd,
    'sellingCap': GetPlatformLimitResponseEbaySellingCapToJSON(value.sellingCap),
  };
}

