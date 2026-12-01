import { exists, mapValues } from '../../runtime.ts';
export interface ListNeighbourhoodsItemNextEvent {
  id: string;
  live: boolean;
  kind: ListNeighbourhoodsItemNextEventKindEnum;
  title: string;
  endsAt: string;
  startsAt: string;
}

export enum ListNeighbourhoodsItemNextEventKindEnum {
  NightMarket = 'night_market',
  SwapMeet = 'swap_meet'
}

export function ListNeighbourhoodsItemNextEventFromJSON(json: any): ListNeighbourhoodsItemNextEvent {
  return ListNeighbourhoodsItemNextEventFromJSONTyped(json, false);
}

export function ListNeighbourhoodsItemNextEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNeighbourhoodsItemNextEvent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'live': json['live'],
    'kind': json['kind'],
    'title': json['title'],
    'endsAt': json['endsAt'],
    'startsAt': json['startsAt'],
  };
}

export function ListNeighbourhoodsItemNextEventToJSON(value?: ListNeighbourhoodsItemNextEvent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'live': value.live,
    'kind': value.kind,
    'title': value.title,
    'endsAt': value.endsAt,
    'startsAt': value.startsAt,
  };
}

