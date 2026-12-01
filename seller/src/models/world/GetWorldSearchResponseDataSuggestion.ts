import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSearchResponseDataSuggestionEntries,
  GetWorldSearchResponseDataSuggestionEntriesFromJSON,
  GetWorldSearchResponseDataSuggestionEntriesFromJSONTyped,
  GetWorldSearchResponseDataSuggestionEntriesToJSON,
} from './GetWorldSearchResponseDataSuggestionEntries.ts';

/**
 * With no results: a chart to try instead (06 section 12: zero results suggest charts).
 */
export interface GetWorldSearchResponseDataSuggestion {
  chart: GetWorldSearchResponseDataSuggestionChartEnum;
  label: string;
  blurb: string;
  genre?: GetWorldSearchResponseDataSuggestionGenreEnum;
  generatedAt: string;
  entries: Array<GetWorldSearchResponseDataSuggestionEntries>;
}

export enum GetWorldSearchResponseDataSuggestionChartEnum {
  Friends = 'friends',
  TopPlaying = 'top-playing',
  Trending = 'trending',
  NewRising = 'new-rising',
  TopRated = 'top-rated',
  MostFavorited = 'most-favorited'
}/**
*/
export enum GetWorldSearchResponseDataSuggestionGenreEnum {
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

export function GetWorldSearchResponseDataSuggestionFromJSON(json: any): GetWorldSearchResponseDataSuggestion {
  return GetWorldSearchResponseDataSuggestionFromJSONTyped(json, false);
}

export function GetWorldSearchResponseDataSuggestionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSearchResponseDataSuggestion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chart': json['chart'],
    'label': json['label'],
    'blurb': json['blurb'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'generatedAt': json['generatedAt'],
    'entries': ((json['entries'] as Array<any>).map(GetWorldSearchResponseDataSuggestionEntriesFromJSON)),
  };
}

export function GetWorldSearchResponseDataSuggestionToJSON(value?: GetWorldSearchResponseDataSuggestion | null): any {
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
    'entries': ((value.entries as Array<any>).map(GetWorldSearchResponseDataSuggestionEntriesToJSON)),
  };
}

