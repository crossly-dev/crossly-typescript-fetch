import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldDiscoverRowResponseDataRows {
  id: GetWorldDiscoverRowResponseDataRowsIdEnum;
  title: string;
  /**
   * The chart the row previews ("See all" opens it), when it is one.
   */
  chart?: GetWorldDiscoverRowResponseDataRowsChartEnum;
  genre?: GetWorldDiscoverRowResponseDataRowsGenreEnum;
  tiles: Array<{ [key: string]: any; }>;
}

export enum GetWorldDiscoverRowResponseDataRowsIdEnum {
  Worlds = 'worlds',
  Featured = 'featured',
  Continue = 'continue',
  Friends = 'friends',
  Classic = 'classic',
  Sponsored = 'sponsored',
  Recommended = 'recommended',
  TopPlaying = 'top-playing',
  Trending = 'trending',
  NewRising = 'new-rising',
  TopRated = 'top-rated',
  ShopTheWorld = 'shop-the-world',
  CardGames = 'card-games',
  Genreshopping = 'genre:shopping',
  Genreother = 'genre:other',
  Genresocial = 'genre:social',
  Genrestrategy = 'genre:strategy',
  Genrehangout = 'genre:hangout',
  Genresimulation = 'genre:simulation',
  Genreobby = 'genre:obby',
  Genreadventure = 'genre:adventure',
  Genreroleplay = 'genre:roleplay',
  Genresports = 'genre:sports',
  Genrearcade = 'genre:arcade',
  GenrecardGames = 'genre:card_games'
}/**
*/
export enum GetWorldDiscoverRowResponseDataRowsChartEnum {
  Friends = 'friends',
  TopPlaying = 'top-playing',
  Trending = 'trending',
  NewRising = 'new-rising',
  TopRated = 'top-rated',
  MostFavorited = 'most-favorited'
}/**
*/
export enum GetWorldDiscoverRowResponseDataRowsGenreEnum {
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

export function GetWorldDiscoverRowResponseDataRowsFromJSON(json: any): GetWorldDiscoverRowResponseDataRows {
  return GetWorldDiscoverRowResponseDataRowsFromJSONTyped(json, false);
}

export function GetWorldDiscoverRowResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDiscoverRowResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'chart': !exists(json, 'chart') ? undefined : json['chart'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'tiles': json['tiles'],
  };
}

export function GetWorldDiscoverRowResponseDataRowsToJSON(value?: GetWorldDiscoverRowResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'chart': value.chart,
    'genre': value.genre,
    'tiles': value.tiles,
  };
}

