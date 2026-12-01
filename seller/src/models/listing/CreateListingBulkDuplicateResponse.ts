import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkDuplicateResponseResults,
  CreateListingBulkDuplicateResponseResultsFromJSON,
  CreateListingBulkDuplicateResponseResultsFromJSONTyped,
  CreateListingBulkDuplicateResponseResultsToJSON,
} from './CreateListingBulkDuplicateResponseResults.ts';

export interface CreateListingBulkDuplicateResponse {
  duplicated: number;
  failed: number;
  results: Array<CreateListingBulkDuplicateResponseResults>;
}

export function CreateListingBulkDuplicateResponseFromJSON(json: any): CreateListingBulkDuplicateResponse {
  return CreateListingBulkDuplicateResponseFromJSONTyped(json, false);
}

export function CreateListingBulkDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDuplicateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'duplicated': json['duplicated'],
    'failed': json['failed'],
    'results': ((json['results'] as Array<any>).map(CreateListingBulkDuplicateResponseResultsFromJSON)),
  };
}

export function CreateListingBulkDuplicateResponseToJSON(value?: CreateListingBulkDuplicateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'duplicated': value.duplicated,
    'failed': value.failed,
    'results': ((value.results as Array<any>).map(CreateListingBulkDuplicateResponseResultsToJSON)),
  };
}

