import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalSettingResponseDataDefaults,
  GetRentalSettingResponseDataDefaultsFromJSON,
  GetRentalSettingResponseDataDefaultsFromJSONTyped,
  GetRentalSettingResponseDataDefaultsToJSON,
} from './GetRentalSettingResponseDataDefaults.ts';

export interface GetRentalSettingResponseData {
  defaults: GetRentalSettingResponseDataDefaults;
  payoutTiming: GetRentalSettingResponseDataPayoutTimingEnum;
  /**
   * Whether on_start is open to this seller (the platform rule), and why not when it isn't.
   */
  onStartAllowed: boolean;
  onStartNote?: string | null;
  updatedAt?: string | null;
}

export enum GetRentalSettingResponseDataPayoutTimingEnum {
  Start = 'on_start',
  Return = 'on_return'
}

export function GetRentalSettingResponseDataFromJSON(json: any): GetRentalSettingResponseData {
  return GetRentalSettingResponseDataFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaults': GetRentalSettingResponseDataDefaultsFromJSON(json['defaults']),
    'payoutTiming': json['payoutTiming'],
    'onStartAllowed': json['onStartAllowed'],
    'onStartNote': !exists(json, 'onStartNote') ? undefined : json['onStartNote'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetRentalSettingResponseDataToJSON(value?: GetRentalSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaults': GetRentalSettingResponseDataDefaultsToJSON(value.defaults),
    'payoutTiming': value.payoutTiming,
    'onStartAllowed': value.onStartAllowed,
    'onStartNote': value.onStartNote,
    'updatedAt': value.updatedAt,
  };
}

