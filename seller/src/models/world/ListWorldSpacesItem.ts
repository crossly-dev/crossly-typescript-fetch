import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldSpacesItemNext,
  ListWorldSpacesItemNextFromJSON,
  ListWorldSpacesItemNextFromJSONTyped,
  ListWorldSpacesItemNextToJSON,
} from './ListWorldSpacesItemNext.ts';

export interface ListWorldSpacesItem {
  slug: string;
  name: string;
  venue: ListWorldSpacesItemVenueEnum;
  about?: string | null;
  members: number;
  here: number;
  next?: ListWorldSpacesItemNext | null;
}

export enum ListWorldSpacesItemVenueEnum {
  Stage = 'stage',
  Gallery = 'gallery',
  CardClub = 'card_club',
  SneakerMeet = 'sneaker_meet',
  VintageMarket = 'vintage_market',
  Clubhouse = 'clubhouse'
}

export function ListWorldSpacesItemFromJSON(json: any): ListWorldSpacesItem {
  return ListWorldSpacesItemFromJSONTyped(json, false);
}

export function ListWorldSpacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpacesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'venue': json['venue'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'members': json['members'],
    'here': json['here'],
    'next': !exists(json, 'next') ? undefined : ListWorldSpacesItemNextFromJSON(json['next']),
  };
}

export function ListWorldSpacesItemToJSON(value?: ListWorldSpacesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'venue': value.venue,
    'about': value.about,
    'members': value.members,
    'here': value.here,
    'next': ListWorldSpacesItemNextToJSON(value.next),
  };
}

