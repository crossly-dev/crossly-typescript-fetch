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

export interface CreateAutomationSharingScheduleRequest {
  platform: string;
  action?: CreateAutomationSharingScheduleRequestActionEnum;
  source?: CreateAutomationSharingScheduleRequestSourceEnum;
  partyIds?: Array<string>;
  order?: CreateAutomationSharingScheduleRequestOrderEnum;
  pace?: CreateAutomationSharingScheduleRequestPaceEnum;
  perRunCap?: number;
  dailyCap?: number | null;
  window?: StartEnd;
  days?: Array<number>;
  roundsPerDay?: number;
  timezone?: string;
  filters?: ListAutomationSharingSchedulesItemConfigFilters;
  followBack?: boolean;
  returnShare?: boolean;
  name?: string;
  enabled?: boolean;
}

export enum CreateAutomationSharingScheduleRequestActionEnum {
  Share = 'share',
  Bump = 'bump'
}/**
*/
export enum CreateAutomationSharingScheduleRequestSourceEnum {
  Party = 'party',
  Closet = 'closet'
}/**
*/
export enum CreateAutomationSharingScheduleRequestOrderEnum {
  TopDown = 'top_down',
  BottomUp = 'bottom_up',
  Random = 'random',
  PriceLowHigh = 'price_low_high',
  PriceHighLow = 'price_high_low'
}/**
*/
export enum CreateAutomationSharingScheduleRequestPaceEnum {
  Gentle = 'gentle',
  Steady = 'steady',
  Brisk = 'brisk',
  Fast = 'fast'
}

export function CreateAutomationSharingScheduleRequestFromJSON(json: any): CreateAutomationSharingScheduleRequest {
  return CreateAutomationSharingScheduleRequestFromJSONTyped(json, false);
}

export function CreateAutomationSharingScheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'action': !exists(json, 'action') ? undefined : json['action'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'partyIds': !exists(json, 'partyIds') ? undefined : json['partyIds'],
    'order': !exists(json, 'order') ? undefined : json['order'],
    'pace': !exists(json, 'pace') ? undefined : json['pace'],
    'perRunCap': !exists(json, 'perRunCap') ? undefined : json['perRunCap'],
    'dailyCap': !exists(json, 'dailyCap') ? undefined : json['dailyCap'],
    'window': !exists(json, 'window') ? undefined : StartEndFromJSON(json['window']),
    'days': !exists(json, 'days') ? undefined : json['days'],
    'roundsPerDay': !exists(json, 'roundsPerDay') ? undefined : json['roundsPerDay'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'filters': !exists(json, 'filters') ? undefined : ListAutomationSharingSchedulesItemConfigFiltersFromJSON(json['filters']),
    'followBack': !exists(json, 'followBack') ? undefined : json['followBack'],
    'returnShare': !exists(json, 'returnShare') ? undefined : json['returnShare'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function CreateAutomationSharingScheduleRequestToJSON(value?: CreateAutomationSharingScheduleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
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
    'name': value.name,
    'enabled': value.enabled,
  };
}

