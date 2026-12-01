import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount,
  AverageCountFromJSON,
  AverageCountFromJSONTyped,
  AverageCountToJSON,
} from '../common/AverageCount.ts';
import {
  GetWorldGameLeaderboardResponseDataScoring,
  GetWorldGameLeaderboardResponseDataScoringFromJSON,
  GetWorldGameLeaderboardResponseDataScoringFromJSONTyped,
  GetWorldGameLeaderboardResponseDataScoringToJSON,
} from './GetWorldGameLeaderboardResponseDataScoring.ts';
import {
  GetWorldGameResponseDataContests,
  GetWorldGameResponseDataContestsFromJSON,
  GetWorldGameResponseDataContestsFromJSONTyped,
  GetWorldGameResponseDataContestsToJSON,
} from './GetWorldGameResponseDataContests.ts';
import {
  GetWorldGameResponseDataPiece,
  GetWorldGameResponseDataPieceFromJSON,
  GetWorldGameResponseDataPieceFromJSONTyped,
  GetWorldGameResponseDataPieceToJSON,
} from './GetWorldGameResponseDataPiece.ts';
import {
  GetWorldGameResponseDataPlacesItem,
  GetWorldGameResponseDataPlacesItemFromJSON,
  GetWorldGameResponseDataPlacesItemFromJSONTyped,
  GetWorldGameResponseDataPlacesItemToJSON,
} from './GetWorldGameResponseDataPlacesItem.ts';
import {
  GetWorldGameResponseDataRewards,
  GetWorldGameResponseDataRewardsFromJSON,
  GetWorldGameResponseDataRewardsFromJSONTyped,
  GetWorldGameResponseDataRewardsToJSON,
} from './GetWorldGameResponseDataRewards.ts';
import {
  GetWorldGameResponseDataStore,
  GetWorldGameResponseDataStoreFromJSON,
  GetWorldGameResponseDataStoreFromJSONTyped,
  GetWorldGameResponseDataStoreToJSON,
} from './GetWorldGameResponseDataStore.ts';
import {
  MinMax,
  MinMaxFromJSON,
  MinMaxFromJSONTyped,
  MinMaxToJSON,
} from '../common/MinMax.ts';

export interface GetWorldGameResponseData {
  stars: AverageCount;
  myStars?: number | null;
  store: Array<GetWorldGameResponseDataStore>;
  id: string;
  slug: string;
  name: string;
  version: string;
  description: string;
  mode: GetWorldGameResponseDataModeEnum;
  players: MinMax;
  places: Array<GetWorldGameResponseDataPlacesItem>;
  rating: GetWorldGameResponseDataRatingEnum;
  scoring?: GetWorldGameLeaderboardResponseDataScoring | null;
  contests?: GetWorldGameResponseDataContests | null;
  rewards: Array<GetWorldGameResponseDataRewards>;
  thumbnail?: string | null;
  fits?: { [key: string]: any; } | null;
  piece: GetWorldGameResponseDataPiece;
  author?: string | null;
}

export enum GetWorldGameResponseDataModeEnum {
  Object = 'object',
  Table = 'table',
  Arena = 'arena'
}/**
*/
export enum GetWorldGameResponseDataRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}

export function GetWorldGameResponseDataFromJSON(json: any): GetWorldGameResponseData {
  return GetWorldGameResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stars': AverageCountFromJSON(json['stars']),
    'myStars': !exists(json, 'myStars') ? undefined : json['myStars'],
    'store': ((json['store'] as Array<any>).map(GetWorldGameResponseDataStoreFromJSON)),
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'version': json['version'],
    'description': json['description'],
    'mode': json['mode'],
    'players': MinMaxFromJSON(json['players']),
    'places': ((json['places'] as Array<any>).map(GetWorldGameResponseDataPlacesItemFromJSON)),
    'rating': json['rating'],
    'scoring': !exists(json, 'scoring') ? undefined : GetWorldGameLeaderboardResponseDataScoringFromJSON(json['scoring']),
    'contests': !exists(json, 'contests') ? undefined : GetWorldGameResponseDataContestsFromJSON(json['contests']),
    'rewards': ((json['rewards'] as Array<any>).map(GetWorldGameResponseDataRewardsFromJSON)),
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'fits': !exists(json, 'fits') ? undefined : json['fits'],
    'piece': GetWorldGameResponseDataPieceFromJSON(json['piece']),
    'author': !exists(json, 'author') ? undefined : json['author'],
  };
}

export function GetWorldGameResponseDataToJSON(value?: GetWorldGameResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stars': AverageCountToJSON(value.stars),
    'myStars': value.myStars,
    'store': ((value.store as Array<any>).map(GetWorldGameResponseDataStoreToJSON)),
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'version': value.version,
    'description': value.description,
    'mode': value.mode,
    'players': MinMaxToJSON(value.players),
    'places': ((value.places as Array<any>).map(GetWorldGameResponseDataPlacesItemToJSON)),
    'rating': value.rating,
    'scoring': GetWorldGameLeaderboardResponseDataScoringToJSON(value.scoring),
    'contests': GetWorldGameResponseDataContestsToJSON(value.contests),
    'rewards': ((value.rewards as Array<any>).map(GetWorldGameResponseDataRewardsToJSON)),
    'thumbnail': value.thumbnail,
    'fits': value.fits,
    'piece': GetWorldGameResponseDataPieceToJSON(value.piece),
    'author': value.author,
  };
}

