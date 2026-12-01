import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount2,
  AverageCount2FromJSON,
  AverageCount2FromJSONTyped,
  AverageCount2ToJSON,
} from '../common/AverageCount2.ts';
import {
  HrefPlace,
  HrefPlaceFromJSON,
  HrefPlaceFromJSONTyped,
  HrefPlaceToJSON,
} from '../common/HrefPlace.ts';

export interface GetWorldLauncherResponseDataPortals {
  key: string;
  kind: GetWorldLauncherResponseDataPortalsKindEnum;
  row: GetWorldLauncherResponseDataPortalsRowEnum;
  /**
   * Position in the layout: 0..11 the portal ring, then the rest.
   */
  slot: number;
  title: string;
  /**
   * ASCII, short: the creator, or what it is.
   */
  subtitle: string;
  thumbnail?: string | null;
  rating: GetWorldLauncherResponseDataPortalsRatingEnum;
  /**
   * Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface.
   */
  descriptors?: Array<string> | null;
  stars?: AverageCount2 | null;
  /**
   * Players in it now (every api container, refreshed every few seconds).
   */
  ccu: number;
  /**
   * Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them.
   */
  friends: Array<{ [key: string]: any; }>;
  friendsCount: number;
  firstParty: boolean;
  /**
   * In its guaranteed test impressions ("New & rising").
   */
  newAndRising: boolean;
  /**
   * The ranking composite over the last 28 days (discoveryScore).
   */
  score: number;
  play: HrefPlace;
}

export enum GetWorldLauncherResponseDataPortalsKindEnum {
  Worlds = 'worlds',
  Classic = 'classic',
  FirstParty = 'first_party',
  TcgTable = 'tcg_table'
}/**
*/
export enum GetWorldLauncherResponseDataPortalsRowEnum {
  New = 'new',
  Top = 'top',
  Friends = 'friends',
  More = 'more'
}/**
*/
export enum GetWorldLauncherResponseDataPortalsRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function GetWorldLauncherResponseDataPortalsFromJSON(json: any): GetWorldLauncherResponseDataPortals {
  return GetWorldLauncherResponseDataPortalsFromJSONTyped(json, false);
}

export function GetWorldLauncherResponseDataPortalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldLauncherResponseDataPortals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'kind': json['kind'],
    'row': json['row'],
    'slot': json['slot'],
    'title': json['title'],
    'subtitle': json['subtitle'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'rating': json['rating'],
    'descriptors': !exists(json, 'descriptors') ? undefined : json['descriptors'],
    'stars': !exists(json, 'stars') ? undefined : AverageCount2FromJSON(json['stars']),
    'ccu': json['ccu'],
    'friends': json['friends'],
    'friendsCount': json['friendsCount'],
    'firstParty': json['firstParty'],
    'newAndRising': json['newAndRising'],
    'score': json['score'],
    'play': HrefPlaceFromJSON(json['play']),
  };
}

export function GetWorldLauncherResponseDataPortalsToJSON(value?: GetWorldLauncherResponseDataPortals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'kind': value.kind,
    'row': value.row,
    'slot': value.slot,
    'title': value.title,
    'subtitle': value.subtitle,
    'thumbnail': value.thumbnail,
    'rating': value.rating,
    'descriptors': value.descriptors,
    'stars': AverageCount2ToJSON(value.stars),
    'ccu': value.ccu,
    'friends': value.friends,
    'friendsCount': value.friendsCount,
    'firstParty': value.firstParty,
    'newAndRising': value.newAndRising,
    'score': value.score,
    'play': HrefPlaceToJSON(value.play),
  };
}

