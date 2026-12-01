import { exists, mapValues } from '../../runtime.ts';
import {
  GetBillingUsageResponseDataLimits,
  GetBillingUsageResponseDataLimitsFromJSON,
  GetBillingUsageResponseDataLimitsFromJSONTyped,
  GetBillingUsageResponseDataLimitsToJSON,
} from './GetBillingUsageResponseDataLimits.ts';

export interface GetBillingUsageResponseData {
  storefrontId?: string;
  tier?: GetBillingUsageResponseDataTierEnum;
  status?: string;
  interval?: GetBillingUsageResponseDataIntervalEnum;
  grandfathered?: boolean;
  pooled?: boolean;
  coveredStoreCount?: number;
  currentPeriodEnd?: Date | null;
  cancelAtPeriodEnd?: boolean;
  limits?: Array<GetBillingUsageResponseDataLimits>;
}

export enum GetBillingUsageResponseDataTierEnum {
  Free = 'free',
  Starter = 'starter',
  Pro = 'pro',
  Business = 'business',
  Scale = 'scale'
}/**
*/
export enum GetBillingUsageResponseDataIntervalEnum {
  Month = 'month',
  Year = 'year'
}

export function GetBillingUsageResponseDataFromJSON(json: any): GetBillingUsageResponseData {
  return GetBillingUsageResponseDataFromJSONTyped(json, false);
}

export function GetBillingUsageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'interval': !exists(json, 'interval') ? undefined : json['interval'],
    'grandfathered': !exists(json, 'grandfathered') ? undefined : json['grandfathered'],
    'pooled': !exists(json, 'pooled') ? undefined : json['pooled'],
    'coveredStoreCount': !exists(json, 'coveredStoreCount') ? undefined : json['coveredStoreCount'],
    'currentPeriodEnd': !exists(json, 'currentPeriodEnd') ? undefined : (json['currentPeriodEnd'] === null ? null : new Date(json['currentPeriodEnd'])),
    'cancelAtPeriodEnd': !exists(json, 'cancelAtPeriodEnd') ? undefined : json['cancelAtPeriodEnd'],
    'limits': !exists(json, 'limits') ? undefined : ((json['limits'] as Array<any>).map(GetBillingUsageResponseDataLimitsFromJSON)),
  };
}

export function GetBillingUsageResponseDataToJSON(value?: GetBillingUsageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'tier': value.tier,
    'status': value.status,
    'interval': value.interval,
    'grandfathered': value.grandfathered,
    'pooled': value.pooled,
    'coveredStoreCount': value.coveredStoreCount,
    'currentPeriodEnd': value.currentPeriodEnd === undefined ? undefined : (value.currentPeriodEnd === null ? null : value.currentPeriodEnd.toISOString()),
    'cancelAtPeriodEnd': value.cancelAtPeriodEnd,
    'limits': value.limits === undefined ? undefined : ((value.limits as Array<any>).map(GetBillingUsageResponseDataLimitsToJSON)),
  };
}

