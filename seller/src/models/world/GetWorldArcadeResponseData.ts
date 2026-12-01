import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldArcadeResponseDataCabinets,
  GetWorldArcadeResponseDataCabinetsFromJSON,
  GetWorldArcadeResponseDataCabinetsFromJSONTyped,
  GetWorldArcadeResponseDataCabinetsToJSON,
} from './GetWorldArcadeResponseDataCabinets.ts';
import {
  GetWorldArcadeResponseDataScores,
  GetWorldArcadeResponseDataScoresFromJSON,
  GetWorldArcadeResponseDataScoresFromJSONTyped,
  GetWorldArcadeResponseDataScoresToJSON,
} from './GetWorldArcadeResponseDataScores.ts';

export interface GetWorldArcadeResponseData {
  cabinets: Array<GetWorldArcadeResponseDataCabinets>;
  scores: Array<GetWorldArcadeResponseDataScores>;
  /**
   * Creators' games live in the Arcade right now.
   */
  creatorGames: number;
}

export function GetWorldArcadeResponseDataFromJSON(json: any): GetWorldArcadeResponseData {
  return GetWorldArcadeResponseDataFromJSONTyped(json, false);
}

export function GetWorldArcadeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cabinets': ((json['cabinets'] as Array<any>).map(GetWorldArcadeResponseDataCabinetsFromJSON)),
    'scores': ((json['scores'] as Array<any>).map(GetWorldArcadeResponseDataScoresFromJSON)),
    'creatorGames': json['creatorGames'],
  };
}

export function GetWorldArcadeResponseDataToJSON(value?: GetWorldArcadeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cabinets': ((value.cabinets as Array<any>).map(GetWorldArcadeResponseDataCabinetsToJSON)),
    'scores': ((value.scores as Array<any>).map(GetWorldArcadeResponseDataScoresToJSON)),
    'creatorGames': value.creatorGames,
  };
}

