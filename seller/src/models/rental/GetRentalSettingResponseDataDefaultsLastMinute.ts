import { exists, mapValues } from '../../runtime.ts';
/**
 * A booking that starts within `withinDays` of today gets `bps` off.
 */
export interface GetRentalSettingResponseDataDefaultsLastMinute {
  withinDays: number;
  bps: number;
}

export function GetRentalSettingResponseDataDefaultsLastMinuteFromJSON(json: any): GetRentalSettingResponseDataDefaultsLastMinute {
  return GetRentalSettingResponseDataDefaultsLastMinuteFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsLastMinuteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsLastMinute {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withinDays': json['withinDays'],
    'bps': json['bps'],
  };
}

export function GetRentalSettingResponseDataDefaultsLastMinuteToJSON(value?: GetRentalSettingResponseDataDefaultsLastMinute | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withinDays': value.withinDays,
    'bps': value.bps,
  };
}

