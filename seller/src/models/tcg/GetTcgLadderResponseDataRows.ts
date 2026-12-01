import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgLadderResponseDataRows {
  season: string;
  rating: number;
  peak: number;
  tier: string;
  tierName: string;
  games: number;
  wins: number;
  losses: number;
  draws: number;
  place: number;
  name: string;
}

export function GetTcgLadderResponseDataRowsFromJSON(json: any): GetTcgLadderResponseDataRows {
  return GetTcgLadderResponseDataRowsFromJSONTyped(json, false);
}

export function GetTcgLadderResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'season': json['season'],
    'rating': json['rating'],
    'peak': json['peak'],
    'tier': json['tier'],
    'tierName': json['tierName'],
    'games': json['games'],
    'wins': json['wins'],
    'losses': json['losses'],
    'draws': json['draws'],
    'place': json['place'],
    'name': json['name'],
  };
}

export function GetTcgLadderResponseDataRowsToJSON(value?: GetTcgLadderResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'season': value.season,
    'rating': value.rating,
    'peak': value.peak,
    'tier': value.tier,
    'tierName': value.tierName,
    'games': value.games,
    'wins': value.wins,
    'losses': value.losses,
    'draws': value.draws,
    'place': value.place,
    'name': value.name,
  };
}

