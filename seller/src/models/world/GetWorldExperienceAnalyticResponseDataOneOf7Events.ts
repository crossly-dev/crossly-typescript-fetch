import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf7Events {
  name: string;
  firstSeenAt: string;
  lastSeenAt: string;
  events: number;
  valueSum: number;
  valueAvg?: number | null;
  series: Array<{ [key: string]: any; }>;
}

export function GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf7Events {
  return GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf7EventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf7Events {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'firstSeenAt': json['firstSeenAt'],
    'lastSeenAt': json['lastSeenAt'],
    'events': json['events'],
    'valueSum': json['valueSum'],
    'valueAvg': !exists(json, 'valueAvg') ? undefined : json['valueAvg'],
    'series': json['series'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf7EventsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf7Events | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'firstSeenAt': value.firstSeenAt,
    'lastSeenAt': value.lastSeenAt,
    'events': value.events,
    'valueSum': value.valueSum,
    'valueAvg': value.valueAvg,
    'series': value.series,
  };
}

