import { exists, mapValues } from '../../runtime.ts';
export interface ListStreetEventsItem {
  id: string;
  kind: ListStreetEventsItemKindEnum;
  title: string;
  startsAt: string;
  endsAt: string;
  live: boolean;
  /**
   * Weekly platform event (true) or owner-scheduled (false).
   */
  scheduled: boolean;
}

export enum ListStreetEventsItemKindEnum {
  NightMarket = 'night_market',
  SwapMeet = 'swap_meet'
}

export function ListStreetEventsItemFromJSON(json: any): ListStreetEventsItem {
  return ListStreetEventsItemFromJSONTyped(json, false);
}

export function ListStreetEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'live': json['live'],
    'scheduled': json['scheduled'],
  };
}

export function ListStreetEventsItemToJSON(value?: ListStreetEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'live': value.live,
    'scheduled': value.scheduled,
  };
}

