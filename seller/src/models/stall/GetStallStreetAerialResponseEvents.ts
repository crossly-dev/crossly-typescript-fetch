import { exists, mapValues } from '../../runtime.ts';
export interface GetStallStreetAerialResponseEvents {
  eventId: string;
  kind: GetStallStreetAerialResponseEventsKindEnum;
  label: string;
  title: string;
  startsAt: string;
  endsAt: string;
  layout: GetStallStreetAerialResponseEventsLayoutEnum;
  taken: Array<{ [key: string]: any; }>;
}

export enum GetStallStreetAerialResponseEventsKindEnum {
  NightMarket = 'night_market',
  SwapMeet = 'swap_meet'
}/**
*/
export enum GetStallStreetAerialResponseEventsLayoutEnum {
  NightMarket = 'night_market',
  SwapMeet = 'swap_meet'
}

export function GetStallStreetAerialResponseEventsFromJSON(json: any): GetStallStreetAerialResponseEvents {
  return GetStallStreetAerialResponseEventsFromJSONTyped(json, false);
}

export function GetStallStreetAerialResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallStreetAerialResponseEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventId': json['eventId'],
    'kind': json['kind'],
    'label': json['label'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'layout': json['layout'],
    'taken': json['taken'],
  };
}

export function GetStallStreetAerialResponseEventsToJSON(value?: GetStallStreetAerialResponseEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventId': value.eventId,
    'kind': value.kind,
    'label': value.label,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'layout': value.layout,
    'taken': value.taken,
  };
}

