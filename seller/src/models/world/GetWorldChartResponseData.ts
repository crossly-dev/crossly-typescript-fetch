import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldChartResponseDataEntries,
  GetWorldChartResponseDataEntriesFromJSON,
  GetWorldChartResponseDataEntriesFromJSONTyped,
  GetWorldChartResponseDataEntriesToJSON,
} from './GetWorldChartResponseDataEntries.ts';

export interface GetWorldChartResponseData {
  chart: GetWorldChartResponseDataChartEnum;
  label: string;
  blurb: string;
  genre?: GetWorldChartResponseDataGenreEnum;
  generatedAt: string;
  entries: Array<GetWorldChartResponseDataEntries>;
}

export enum GetWorldChartResponseDataChartEnum {
  Friends = 'friends',
  TopPlaying = 'top-playing',
  Trending = 'trending',
  NewRising = 'new-rising',
  TopRated = 'top-rated',
  MostFavorited = 'most-favorited'
}/**
*/
export enum GetWorldChartResponseDataGenreEnum {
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
}

export function GetWorldChartResponseDataFromJSON(json: any): GetWorldChartResponseData {
  return GetWorldChartResponseDataFromJSONTyped(json, false);
}

export function GetWorldChartResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChartResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chart': json['chart'],
    'label': json['label'],
    'blurb': json['blurb'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'generatedAt': json['generatedAt'],
    'entries': ((json['entries'] as Array<any>).map(GetWorldChartResponseDataEntriesFromJSON)),
  };
}

export function GetWorldChartResponseDataToJSON(value?: GetWorldChartResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chart': value.chart,
    'label': value.label,
    'blurb': value.blurb,
    'genre': value.genre,
    'generatedAt': value.generatedAt,
    'entries': ((value.entries as Array<any>).map(GetWorldChartResponseDataEntriesToJSON)),
  };
}

