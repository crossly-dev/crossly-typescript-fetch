import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationSharingSchedulesItemConfigFilters,
  ListAutomationSharingSchedulesItemConfigFiltersFromJSON,
  ListAutomationSharingSchedulesItemConfigFiltersFromJSONTyped,
  ListAutomationSharingSchedulesItemConfigFiltersToJSON,
} from './ListAutomationSharingSchedulesItemConfigFilters.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface ListAutomationSharingSchedulesItemConfig {
  action: ListAutomationSharingSchedulesItemConfigActionEnum;
  source: ListAutomationSharingSchedulesItemConfigSourceEnum;
  /**
   * Poshmark party (event) ids; only with source 'party'.
   */
  partyIds: Array<string>;
  order: ListAutomationSharingSchedulesItemConfigOrderEnum;
  pace: ListAutomationSharingSchedulesItemConfigPaceEnum;
  /**
   * At most this many listings per round.
   */
  perRunCap: number;
  /**
   * At most this many per day across the rounds; null = rounds × perRunCap.
   */
  dailyCap?: number | null;
  window: StartEnd;
  /**
   * Weekdays it runs on, 0 = Sunday.
   */
  days: Array<number>;
  roundsPerDay: number;
  /**
   * IANA zone the window is in.
   */
  timezone: string;
  filters: ListAutomationSharingSchedulesItemConfigFilters;
  followBack: boolean;
  returnShare: boolean;
}

export enum ListAutomationSharingSchedulesItemConfigActionEnum {
  Share = 'share',
  Bump = 'bump'
}/**
*/
export enum ListAutomationSharingSchedulesItemConfigSourceEnum {
  Party = 'party',
  Closet = 'closet'
}/**
*/
export enum ListAutomationSharingSchedulesItemConfigOrderEnum {
  TopDown = 'top_down',
  BottomUp = 'bottom_up',
  Random = 'random',
  PriceLowHigh = 'price_low_high',
  PriceHighLow = 'price_high_low'
}/**
*/
export enum ListAutomationSharingSchedulesItemConfigPaceEnum {
  Gentle = 'gentle',
  Steady = 'steady',
  Brisk = 'brisk',
  Fast = 'fast'
}

export function ListAutomationSharingSchedulesItemConfigFromJSON(json: any): ListAutomationSharingSchedulesItemConfig {
  return ListAutomationSharingSchedulesItemConfigFromJSONTyped(json, false);
}

export function ListAutomationSharingSchedulesItemConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingSchedulesItemConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'source': json['source'],
    'partyIds': json['partyIds'],
    'order': json['order'],
    'pace': json['pace'],
    'perRunCap': json['perRunCap'],
    'dailyCap': !exists(json, 'dailyCap') ? undefined : json['dailyCap'],
    'window': StartEndFromJSON(json['window']),
    'days': json['days'],
    'roundsPerDay': json['roundsPerDay'],
    'timezone': json['timezone'],
    'filters': ListAutomationSharingSchedulesItemConfigFiltersFromJSON(json['filters']),
    'followBack': json['followBack'],
    'returnShare': json['returnShare'],
  };
}

export function ListAutomationSharingSchedulesItemConfigToJSON(value?: ListAutomationSharingSchedulesItemConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'source': value.source,
    'partyIds': value.partyIds,
    'order': value.order,
    'pace': value.pace,
    'perRunCap': value.perRunCap,
    'dailyCap': value.dailyCap,
    'window': StartEndToJSON(value.window),
    'days': value.days,
    'roundsPerDay': value.roundsPerDay,
    'timezone': value.timezone,
    'filters': ListAutomationSharingSchedulesItemConfigFiltersToJSON(value.filters),
    'followBack': value.followBack,
    'returnShare': value.returnShare,
  };
}

