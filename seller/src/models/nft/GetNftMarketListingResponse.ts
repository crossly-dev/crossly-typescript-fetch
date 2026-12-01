import { exists, mapValues } from '../../runtime.ts';
import {
  GetNftMarketListingResponseListings,
  GetNftMarketListingResponseListingsFromJSON,
  GetNftMarketListingResponseListingsFromJSONTyped,
  GetNftMarketListingResponseListingsToJSON,
} from './GetNftMarketListingResponseListings.ts';

export interface GetNftMarketListingResponse {
  listings: Array<GetNftMarketListingResponseListings>;
}

export function GetNftMarketListingResponseFromJSON(json: any): GetNftMarketListingResponse {
  return GetNftMarketListingResponseFromJSONTyped(json, false);
}

export function GetNftMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNftMarketListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': ((json['listings'] as Array<any>).map(GetNftMarketListingResponseListingsFromJSON)),
  };
}

export function GetNftMarketListingResponseToJSON(value?: GetNftMarketListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': ((value.listings as Array<any>).map(GetNftMarketListingResponseListingsToJSON)),
  };
}

