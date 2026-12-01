import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsSeasonal {
  /**
   * Inclusive YYYY-MM-DD.
   */
  start: string;
  end: string;
  label?: string | null;
  adjustBps: number;
}

export function GetRentalSettingResponseDataDefaultsSeasonalFromJSON(json: any): GetRentalSettingResponseDataDefaultsSeasonal {
  return GetRentalSettingResponseDataDefaultsSeasonalFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsSeasonalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsSeasonal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'adjustBps': json['adjustBps'],
  };
}

export function GetRentalSettingResponseDataDefaultsSeasonalToJSON(value?: GetRentalSettingResponseDataDefaultsSeasonal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
    'label': value.label,
    'adjustBps': value.adjustBps,
  };
}

