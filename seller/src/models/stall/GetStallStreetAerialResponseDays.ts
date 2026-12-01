import { exists, mapValues } from '../../runtime.ts';
export interface GetStallStreetAerialResponseDays {
  date: string;
  key: string;
  layout: string;
  taken: Array<{ [key: string]: any; }>;
}

export function GetStallStreetAerialResponseDaysFromJSON(json: any): GetStallStreetAerialResponseDays {
  return GetStallStreetAerialResponseDaysFromJSONTyped(json, false);
}

export function GetStallStreetAerialResponseDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallStreetAerialResponseDays {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'key': json['key'],
    'layout': json['layout'],
    'taken': json['taken'],
  };
}

export function GetStallStreetAerialResponseDaysToJSON(value?: GetStallStreetAerialResponseDays | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'key': value.key,
    'layout': value.layout,
    'taken': value.taken,
  };
}

