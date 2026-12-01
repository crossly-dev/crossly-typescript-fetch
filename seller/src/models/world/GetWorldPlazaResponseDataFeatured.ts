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
import {
  UserIdName,
  UserIdNameFromJSON,
  UserIdNameFromJSONTyped,
  UserIdNameToJSON,
} from '../common/UserIdName.ts';
import {
  UsernameHref,
  UsernameHrefFromJSON,
  UsernameHrefFromJSONTyped,
  UsernameHrefToJSON,
} from '../common/UsernameHref.ts';

export interface GetWorldPlazaResponseDataFeatured {
  genre: GetWorldPlazaResponseDataFeaturedGenreEnum;
  devices: Array<string>;
  /**
   * Most players one server holds (null: unknown).
   */
  maxPlayers?: number | null;
  up: number;
  down: number;
  /**
   * Whole-number thumbs-up percentage (null: no votes yet).
   */
  thumbsUp?: number | null;
  favorites: number;
  /**
   * Paid placement (06 section 9): `label` is then always "Sponsored".
   */
  sponsored: boolean;
  label?: string | null;
  campaignId?: string | null;
  shop?: UsernameHref | null;
  /**
   * A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then
   * the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere.
   */
  icon?: string | null;
  key: string;
  kind: GetWorldPlazaResponseDataFeaturedKindEnum;
  row: GetWorldPlazaResponseDataFeaturedRowEnum;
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
  rating: GetWorldPlazaResponseDataFeaturedRatingEnum;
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
  friends: Array<UserIdName>;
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

export enum GetWorldPlazaResponseDataFeaturedGenreEnum {
  Shopping = 'shopping',
  Other = 'other',
  Social = 'social',
  Strategy = 'strategy',
  Hangout = 'hangout',
  Simulation = 'simulation',
  Obby = 'obby',
  Adventure = 'adventure',
  Roleplay = 'roleplay',
  Sports = 'sports',
  Arcade = 'arcade',
  CardGames = 'card_games'
}/**
*/
export enum GetWorldPlazaResponseDataFeaturedKindEnum {
  Worlds = 'worlds',
  Classic = 'classic',
  FirstParty = 'first_party',
  TcgTable = 'tcg_table'
}/**
*/
export enum GetWorldPlazaResponseDataFeaturedRowEnum {
  New = 'new',
  Top = 'top',
  Friends = 'friends',
  More = 'more'
}/**
*/
export enum GetWorldPlazaResponseDataFeaturedRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function GetWorldPlazaResponseDataFeaturedFromJSON(json: any): GetWorldPlazaResponseDataFeatured {
  return GetWorldPlazaResponseDataFeaturedFromJSONTyped(json, false);
}

export function GetWorldPlazaResponseDataFeaturedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlazaResponseDataFeatured {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'genre': json['genre'],
    'devices': json['devices'],
    'maxPlayers': !exists(json, 'maxPlayers') ? undefined : json['maxPlayers'],
    'up': json['up'],
    'down': json['down'],
    'thumbsUp': !exists(json, 'thumbsUp') ? undefined : json['thumbsUp'],
    'favorites': json['favorites'],
    'sponsored': json['sponsored'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'campaignId': !exists(json, 'campaignId') ? undefined : json['campaignId'],
    'shop': !exists(json, 'shop') ? undefined : UsernameHrefFromJSON(json['shop']),
    'icon': !exists(json, 'icon') ? undefined : json['icon'],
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
    'friends': ((json['friends'] as Array<any>).map(UserIdNameFromJSON)),
    'friendsCount': json['friendsCount'],
    'firstParty': json['firstParty'],
    'newAndRising': json['newAndRising'],
    'score': json['score'],
    'play': HrefPlaceFromJSON(json['play']),
  };
}

export function GetWorldPlazaResponseDataFeaturedToJSON(value?: GetWorldPlazaResponseDataFeatured | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'genre': value.genre,
    'devices': value.devices,
    'maxPlayers': value.maxPlayers,
    'up': value.up,
    'down': value.down,
    'thumbsUp': value.thumbsUp,
    'favorites': value.favorites,
    'sponsored': value.sponsored,
    'label': value.label,
    'campaignId': value.campaignId,
    'shop': UsernameHrefToJSON(value.shop),
    'icon': value.icon,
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
    'friends': ((value.friends as Array<any>).map(UserIdNameToJSON)),
    'friendsCount': value.friendsCount,
    'firstParty': value.firstParty,
    'newAndRising': value.newAndRising,
    'score': value.score,
    'play': HrefPlaceToJSON(value.play),
  };
}

