import { exists, mapValues } from '../../runtime.ts';
/**
 * Omitted on a write = unchanged; null = always open.
 */
export interface UpdateShowroom2ResponseDataSettingsHours {
  tz: string;
  windows: Array<{ [key: string]: any; }>;
}

export function UpdateShowroom2ResponseDataSettingsHoursFromJSON(json: any): UpdateShowroom2ResponseDataSettingsHours {
  return UpdateShowroom2ResponseDataSettingsHoursFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataSettingsHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataSettingsHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tz': json['tz'],
    'windows': json['windows'],
  };
}

export function UpdateShowroom2ResponseDataSettingsHoursToJSON(value?: UpdateShowroom2ResponseDataSettingsHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tz': value.tz,
    'windows': value.windows,
  };
}

