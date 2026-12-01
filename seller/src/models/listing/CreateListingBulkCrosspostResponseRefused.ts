import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostResponseRefusedError,
  CreateListingBulkCrosspostResponseRefusedErrorFromJSON,
  CreateListingBulkCrosspostResponseRefusedErrorFromJSONTyped,
  CreateListingBulkCrosspostResponseRefusedErrorToJSON,
} from './CreateListingBulkCrosspostResponseRefusedError.ts';

export interface CreateListingBulkCrosspostResponseRefused {
  count: number;
  listingIds: Array<string>;
  error: CreateListingBulkCrosspostResponseRefusedError;
}

export function CreateListingBulkCrosspostResponseRefusedFromJSON(json: any): CreateListingBulkCrosspostResponseRefused {
  return CreateListingBulkCrosspostResponseRefusedFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostResponseRefusedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostResponseRefused {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'listingIds': json['listingIds'],
    'error': CreateListingBulkCrosspostResponseRefusedErrorFromJSON(json['error']),
  };
}

export function CreateListingBulkCrosspostResponseRefusedToJSON(value?: CreateListingBulkCrosspostResponseRefused | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'listingIds': value.listingIds,
    'error': CreateListingBulkCrosspostResponseRefusedErrorToJSON(value.error),
  };
}

