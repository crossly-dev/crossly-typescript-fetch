import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesSchedule {
  startsAt?: string | null;
  endsAt?: string | null;
  windows?: Array<{ [key: string]: any; }>;
  /**
   * Whose clock the windows read.
   */
  timeZone?: CreateDiscountCodeRequestRulesScheduleTimeZoneEnum;
  /**
   * The store's IANA zone (the api fills it from the store at save time).
   */
  storeTimeZone?: string | null;
}

export enum CreateDiscountCodeRequestRulesScheduleTimeZoneEnum {
  Store = 'store',
  Buyer = 'buyer'
}

export function CreateDiscountCodeRequestRulesScheduleFromJSON(json: any): CreateDiscountCodeRequestRulesSchedule {
  return CreateDiscountCodeRequestRulesScheduleFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'windows': !exists(json, 'windows') ? undefined : json['windows'],
    'timeZone': !exists(json, 'timeZone') ? undefined : json['timeZone'],
    'storeTimeZone': !exists(json, 'storeTimeZone') ? undefined : json['storeTimeZone'],
  };
}

export function CreateDiscountCodeRequestRulesScheduleToJSON(value?: CreateDiscountCodeRequestRulesSchedule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'windows': value.windows,
    'timeZone': value.timeZone,
    'storeTimeZone': value.storeTimeZone,
  };
}

