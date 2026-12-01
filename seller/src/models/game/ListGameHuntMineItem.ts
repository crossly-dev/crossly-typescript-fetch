import { exists, mapValues } from '../../runtime.ts';
import {
  ListGameHuntMineItemTokens,
  ListGameHuntMineItemTokensFromJSON,
  ListGameHuntMineItemTokensFromJSONTyped,
  ListGameHuntMineItemTokensToJSON,
} from './ListGameHuntMineItemTokens.ts';

export interface ListGameHuntMineItem {
  id: string;
  title: string;
  placeSlug: string;
  stallBookingId?: string | null;
  code?: string | null;
  eventId?: string | null;
  endsAt: string;
  endedAt?: string | null;
  live: boolean;
  draft: boolean;
  tokens: Array<ListGameHuntMineItemTokens>;
  finishers: number;
}

export function ListGameHuntMineItemFromJSON(json: any): ListGameHuntMineItem {
  return ListGameHuntMineItemFromJSONTyped(json, false);
}

export function ListGameHuntMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'placeSlug': json['placeSlug'],
    'stallBookingId': !exists(json, 'stallBookingId') ? undefined : json['stallBookingId'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'eventId': !exists(json, 'eventId') ? undefined : json['eventId'],
    'endsAt': json['endsAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'live': json['live'],
    'draft': json['draft'],
    'tokens': ((json['tokens'] as Array<any>).map(ListGameHuntMineItemTokensFromJSON)),
    'finishers': json['finishers'],
  };
}

export function ListGameHuntMineItemToJSON(value?: ListGameHuntMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'placeSlug': value.placeSlug,
    'stallBookingId': value.stallBookingId,
    'code': value.code,
    'eventId': value.eventId,
    'endsAt': value.endsAt,
    'endedAt': value.endedAt,
    'live': value.live,
    'draft': value.draft,
    'tokens': ((value.tokens as Array<any>).map(ListGameHuntMineItemTokensToJSON)),
    'finishers': value.finishers,
  };
}

