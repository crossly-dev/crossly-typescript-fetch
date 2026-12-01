import { exists, mapValues } from '../../runtime.ts';
export interface GetAccountClosureChecklistResponseLiveListings {
  /**
   * Listings with at least one live marketplace copy.
   */
  listings: number;
  /**
   * Live marketplace copies (one listing on three marketplaces is three).
   */
  copies: number;
  byPlatform: { [key: string]: any; };
  /**
   * The listings "Delist everywhere" would take down (capped).
   */
  listingIds: Array<string>;
}

export function GetAccountClosureChecklistResponseLiveListingsFromJSON(json: any): GetAccountClosureChecklistResponseLiveListings {
  return GetAccountClosureChecklistResponseLiveListingsFromJSONTyped(json, false);
}

export function GetAccountClosureChecklistResponseLiveListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountClosureChecklistResponseLiveListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
    'copies': json['copies'],
    'byPlatform': json['byPlatform'],
    'listingIds': json['listingIds'],
  };
}

export function GetAccountClosureChecklistResponseLiveListingsToJSON(value?: GetAccountClosureChecklistResponseLiveListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'copies': value.copies,
    'byPlatform': value.byPlatform,
    'listingIds': value.listingIds,
  };
}

