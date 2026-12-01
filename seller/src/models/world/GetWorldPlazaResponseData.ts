import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlazaResponseDataBoards,
  GetWorldPlazaResponseDataBoardsFromJSON,
  GetWorldPlazaResponseDataBoardsFromJSONTyped,
  GetWorldPlazaResponseDataBoardsToJSON,
} from './GetWorldPlazaResponseDataBoards.ts';
import {
  GetWorldPlazaResponseDataFeatured,
  GetWorldPlazaResponseDataFeaturedFromJSON,
  GetWorldPlazaResponseDataFeaturedFromJSONTyped,
  GetWorldPlazaResponseDataFeaturedToJSON,
} from './GetWorldPlazaResponseDataFeatured.ts';
import {
  GetWorldPlazaResponseDataRing,
  GetWorldPlazaResponseDataRingFromJSON,
  GetWorldPlazaResponseDataRingFromJSONTyped,
  GetWorldPlazaResponseDataRingToJSON,
} from './GetWorldPlazaResponseDataRing.ts';

export interface GetWorldPlazaResponseData {
  weights: string;
  generatedAt: string;
  /**
   * The ring, in slot order (<= 12); a sponsored portal can only be the last.
   */
  ring: Array<GetWorldPlazaResponseDataRing>;
  rising: Array<GetWorldPlazaResponseDataRing>;
  featured?: GetWorldPlazaResponseDataFeatured | null;
  /**
   * The editorial line under the featured stage.
   */
  featuredNote?: string | null;
  boards: Array<GetWorldPlazaResponseDataBoards>;
  firstPartyShare: number;
}

export function GetWorldPlazaResponseDataFromJSON(json: any): GetWorldPlazaResponseData {
  return GetWorldPlazaResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlazaResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlazaResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weights': json['weights'],
    'generatedAt': json['generatedAt'],
    'ring': ((json['ring'] as Array<any>).map(GetWorldPlazaResponseDataRingFromJSON)),
    'rising': ((json['rising'] as Array<any>).map(GetWorldPlazaResponseDataRingFromJSON)),
    'featured': !exists(json, 'featured') ? undefined : GetWorldPlazaResponseDataFeaturedFromJSON(json['featured']),
    'featuredNote': !exists(json, 'featuredNote') ? undefined : json['featuredNote'],
    'boards': ((json['boards'] as Array<any>).map(GetWorldPlazaResponseDataBoardsFromJSON)),
    'firstPartyShare': json['firstPartyShare'],
  };
}

export function GetWorldPlazaResponseDataToJSON(value?: GetWorldPlazaResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weights': value.weights,
    'generatedAt': value.generatedAt,
    'ring': ((value.ring as Array<any>).map(GetWorldPlazaResponseDataRingToJSON)),
    'rising': ((value.rising as Array<any>).map(GetWorldPlazaResponseDataRingToJSON)),
    'featured': GetWorldPlazaResponseDataFeaturedToJSON(value.featured),
    'featuredNote': value.featuredNote,
    'boards': ((value.boards as Array<any>).map(GetWorldPlazaResponseDataBoardsToJSON)),
    'firstPartyShare': value.firstPartyShare,
  };
}

