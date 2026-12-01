import { exists, mapValues } from '../../runtime.ts';
export interface ListBillingAppAllowancesItem {
  /**
   * "12 of 1,000 managed by Infinity (Crossly Shop)", "... this month via Infinity (resets Dec 1)", or "Counts toward your plan".
   */
  label: string;
  appId: string;
  appName: string;
  limit: number;
  used: number;
  remaining: number;
  platforms: Array<string>;
  limitMode: ListBillingAppAllowancesItemLimitModeEnum;
  limitPeriod: ListBillingAppAllowancesItemLimitPeriodEnum;
  /**
   * Monthly period: ISO instant the count resets (the plan's month boundary); null otherwise.
   */
  resetsAt?: string | null;
  /**
   * Of `used`, the units in the asked store's plan pool (STORE-SCOPE-PLAN §4.1); null when no store was asked.
   */
  storeUsed?: number | null;
}

export enum ListBillingAppAllowancesItemLimitModeEnum {
  Separate = 'separate',
  Shared = 'shared'
}/**
*/
export enum ListBillingAppAllowancesItemLimitPeriodEnum {
  Monthly = 'monthly',
  Total = 'total'
}

export function ListBillingAppAllowancesItemFromJSON(json: any): ListBillingAppAllowancesItem {
  return ListBillingAppAllowancesItemFromJSONTyped(json, false);
}

export function ListBillingAppAllowancesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingAppAllowancesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'appId': json['appId'],
    'appName': json['appName'],
    'limit': json['limit'],
    'used': json['used'],
    'remaining': json['remaining'],
    'platforms': json['platforms'],
    'limitMode': json['limitMode'],
    'limitPeriod': json['limitPeriod'],
    'resetsAt': !exists(json, 'resetsAt') ? undefined : json['resetsAt'],
    'storeUsed': !exists(json, 'storeUsed') ? undefined : json['storeUsed'],
  };
}

export function ListBillingAppAllowancesItemToJSON(value?: ListBillingAppAllowancesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'appId': value.appId,
    'appName': value.appName,
    'limit': value.limit,
    'used': value.used,
    'remaining': value.remaining,
    'platforms': value.platforms,
    'limitMode': value.limitMode,
    'limitPeriod': value.limitPeriod,
    'resetsAt': value.resetsAt,
    'storeUsed': value.storeUsed,
  };
}

