import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemRulesSchedule {
  startsAt?: string | null;
  endsAt?: string | null;
  windows: Array<{ [key: string]: any; }>;
  /**
   * Whose clock the windows read.
   */
  timeZone: ListDiscountCodesItemRulesScheduleTimeZoneEnum;
  /**
   * The store's IANA zone (the api fills it from the store at save time).
   */
  storeTimeZone?: string | null;
}

export enum ListDiscountCodesItemRulesScheduleTimeZoneEnum {
  Store = 'store',
  Buyer = 'buyer'
}

export function ListDiscountCodesItemRulesScheduleFromJSON(json: any): ListDiscountCodesItemRulesSchedule {
  return ListDiscountCodesItemRulesScheduleFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'windows': json['windows'],
    'timeZone': json['timeZone'],
    'storeTimeZone': !exists(json, 'storeTimeZone') ? undefined : json['storeTimeZone'],
  };
}

export function ListDiscountCodesItemRulesScheduleToJSON(value?: ListDiscountCodesItemRulesSchedule | null): any {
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

