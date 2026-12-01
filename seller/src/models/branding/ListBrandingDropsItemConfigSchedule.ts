import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigSchedule {
  timezone: string;
  goLiveAt: string;
  leftovers: ListBrandingDropsItemConfigScheduleLeftoversEnum;
  announceAt?: string | null;
  countdownAt?: string | null;
  endsAt?: string | null;
}

export enum ListBrandingDropsItemConfigScheduleLeftoversEnum {
  Relist = 'relist',
  Close = 'close',
  WaitlistNext = 'waitlist_next'
}

export function ListBrandingDropsItemConfigScheduleFromJSON(json: any): ListBrandingDropsItemConfigSchedule {
  return ListBrandingDropsItemConfigScheduleFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': json['timezone'],
    'goLiveAt': json['goLiveAt'],
    'leftovers': json['leftovers'],
    'announceAt': !exists(json, 'announceAt') ? undefined : json['announceAt'],
    'countdownAt': !exists(json, 'countdownAt') ? undefined : json['countdownAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
  };
}

export function ListBrandingDropsItemConfigScheduleToJSON(value?: ListBrandingDropsItemConfigSchedule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'goLiveAt': value.goLiveAt,
    'leftovers': value.leftovers,
    'announceAt': value.announceAt,
    'countdownAt': value.countdownAt,
    'endsAt': value.endsAt,
  };
}

