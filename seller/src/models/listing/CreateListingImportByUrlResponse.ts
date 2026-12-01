import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingImportByUrlResponseListing,
  CreateListingImportByUrlResponseListingFromJSON,
  CreateListingImportByUrlResponseListingFromJSONTyped,
  CreateListingImportByUrlResponseListingToJSON,
} from './CreateListingImportByUrlResponseListing.ts';

export interface CreateListingImportByUrlResponse {
  outcome: string;
  listing?: CreateListingImportByUrlResponseListing | null;
}

export function CreateListingImportByUrlResponseFromJSON(json: any): CreateListingImportByUrlResponse {
  return CreateListingImportByUrlResponseFromJSONTyped(json, false);
}

export function CreateListingImportByUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingImportByUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
    'listing': !exists(json, 'listing') ? undefined : CreateListingImportByUrlResponseListingFromJSON(json['listing']),
  };
}

export function CreateListingImportByUrlResponseToJSON(value?: CreateListingImportByUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'listing': CreateListingImportByUrlResponseListingToJSON(value.listing),
  };
}

