import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingDuplicateResponseCopies,
  CreateListingDuplicateResponseCopiesFromJSON,
  CreateListingDuplicateResponseCopiesFromJSONTyped,
  CreateListingDuplicateResponseCopiesToJSON,
} from './CreateListingDuplicateResponseCopies.ts';

export interface CreateListingDuplicateResponse {
  sourceListingId: string;
  listingIds: Array<string>;
  copies: Array<CreateListingDuplicateResponseCopies>;
}

export function CreateListingDuplicateResponseFromJSON(json: any): CreateListingDuplicateResponse {
  return CreateListingDuplicateResponseFromJSONTyped(json, false);
}

export function CreateListingDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDuplicateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourceListingId': json['sourceListingId'],
    'listingIds': json['listingIds'],
    'copies': ((json['copies'] as Array<any>).map(CreateListingDuplicateResponseCopiesFromJSON)),
  };
}

export function CreateListingDuplicateResponseToJSON(value?: CreateListingDuplicateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourceListingId': value.sourceListingId,
    'listingIds': value.listingIds,
    'copies': ((value.copies as Array<any>).map(CreateListingDuplicateResponseCopiesToJSON)),
  };
}

