import { exists, mapValues } from '../../runtime.ts';
import {
  CreateNftMarketListingResponseListing,
  CreateNftMarketListingResponseListingFromJSON,
  CreateNftMarketListingResponseListingFromJSONTyped,
  CreateNftMarketListingResponseListingToJSON,
} from './CreateNftMarketListingResponseListing.ts';

export interface CreateNftMarketListingResponse {
  listing: CreateNftMarketListingResponseListing;
}

export function CreateNftMarketListingResponseFromJSON(json: any): CreateNftMarketListingResponse {
  return CreateNftMarketListingResponseFromJSONTyped(json, false);
}

export function CreateNftMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listing': CreateNftMarketListingResponseListingFromJSON(json['listing']),
  };
}

export function CreateNftMarketListingResponseToJSON(value?: CreateNftMarketListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listing': CreateNftMarketListingResponseListingToJSON(value.listing),
  };
}

