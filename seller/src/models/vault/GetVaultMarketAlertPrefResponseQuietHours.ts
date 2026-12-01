import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAlertPrefResponseQuietHours {
  start: string;
  end: string;
  tz: string;
}

export function GetVaultMarketAlertPrefResponseQuietHoursFromJSON(json: any): GetVaultMarketAlertPrefResponseQuietHours {
  return GetVaultMarketAlertPrefResponseQuietHoursFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseQuietHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseQuietHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
    'tz': json['tz'],
  };
}

export function GetVaultMarketAlertPrefResponseQuietHoursToJSON(value?: GetVaultMarketAlertPrefResponseQuietHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
    'tz': value.tz,
  };
}

