import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkDuplicateResponseResultsError,
  CreateListingBulkDuplicateResponseResultsErrorFromJSON,
  CreateListingBulkDuplicateResponseResultsErrorFromJSONTyped,
  CreateListingBulkDuplicateResponseResultsErrorToJSON,
} from './CreateListingBulkDuplicateResponseResultsError.ts';

export interface CreateListingBulkDuplicateResponseResults {
  sourceListingId: string;
  listingIds: Array<string>;
  error?: CreateListingBulkDuplicateResponseResultsError | null;
}

export function CreateListingBulkDuplicateResponseResultsFromJSON(json: any): CreateListingBulkDuplicateResponseResults {
  return CreateListingBulkDuplicateResponseResultsFromJSONTyped(json, false);
}

export function CreateListingBulkDuplicateResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDuplicateResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourceListingId': json['sourceListingId'],
    'listingIds': json['listingIds'],
    'error': !exists(json, 'error') ? undefined : CreateListingBulkDuplicateResponseResultsErrorFromJSON(json['error']),
  };
}

export function CreateListingBulkDuplicateResponseResultsToJSON(value?: CreateListingBulkDuplicateResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourceListingId': value.sourceListingId,
    'listingIds': value.listingIds,
    'error': CreateListingBulkDuplicateResponseResultsErrorToJSON(value.error),
  };
}

